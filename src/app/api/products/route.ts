import { NextResponse } from 'next/server';

export const revalidate = 300; // ISR: revalidate every 5 min

const ETK_CATEGORY_ID = '9d91ceb2-5087-4282-a055-e7ae4a5b79a0';
const UPSTREAM = 'https://lovosis.in/api';
const FETCH_OPTS: RequestInit = { next: { revalidate: 300 } };

/** Fields the client actually needs — strip everything else to shrink payload. */
const PRODUCT_FIELDS = [
  'id','name','slug','description','image_url','image_url_2','image_url_3',
  'key_features','featured','status','created_at',
] as const;

export async function GET() {
  try {
    // Fetch all three endpoints in parallel
    const [productsRes, subcategoriesRes, superSubRes] = await Promise.all([
      fetch(`${UPSTREAM}/products`, FETCH_OPTS),
      fetch(`${UPSTREAM}/subcategories`, FETCH_OPTS),
      fetch(`${UPSTREAM}/super-subcategories`, FETCH_OPTS),
    ]);

    if (!productsRes.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch products' },
        { status: productsRes.status }
      );
    }

    const [productsData, subcatData, superSubData] = await Promise.all([
      productsRes.json(),
      subcategoriesRes.ok ? subcategoriesRes.json() : { subcategories: [] },
      superSubRes.ok ? superSubRes.json() : { superSubcategories: [] },
    ]);

    const allProducts = productsData.products ?? productsData ?? [];
    const allSubcategories = subcatData.subcategories ?? [];
    const allSuperSubcategories = superSubData.superSubcategories ?? [];

    // ── Build ETK subcategory lookup ──
    const etkSubcategories = allSubcategories.filter(
      (sc: { category_id: string }) => sc.category_id === ETK_CATEGORY_ID
    );
    const etkSubcategoryIds = new Set(etkSubcategories.map((sc: { id: string }) => sc.id));
    const etkSubcategoryNameById = new Map<string, string>(
      etkSubcategories.map((sc: { id: string; name: string }) => [sc.id, sc.name])
    );

    // ── Build super-sub → parent subcategory name mapping (ETK only) ──
    const etkSuperSubs = allSuperSubcategories.filter(
      (ssc: { sub_category_id: string }) => etkSubcategoryIds.has(ssc.sub_category_id)
    );
    const etkSuperSubIds = new Set(etkSuperSubs.map((ssc: { id: string }) => ssc.id));
    const superSubToSubName = new Map<string, string>(
      etkSuperSubs.map((ssc: { id: string; sub_category_id: string }) => [
        ssc.id,
        etkSubcategoryNameById.get(ssc.sub_category_id) ?? 'General',
      ])
    );

    // ── Filter & label products ──
    interface RawProduct {
      id: string;
      status: string;
      category_id: string | null;
      category: { id: string; slug: string; name: string } | null;
      sub_category_id: string | null;
      sub_category: { id: string; name: string } | null;
      super_sub_category_id: string | null;
      [key: string]: unknown;
    }

    const etkProducts = allProducts
      .filter((p: RawProduct) => p.status === 'active')
      .map((p: RawProduct) => {
        let label: string | null = null;

        // 1. Direct ETK category
        if (p.category_id === ETK_CATEGORY_ID || p.category?.id === ETK_CATEGORY_ID) {
          label = p.sub_category?.name ?? 'General';
        }
        // 2. Sub-category belongs to ETK
        else if (p.sub_category_id && etkSubcategoryIds.has(p.sub_category_id)) {
          label =
            etkSubcategoryNameById.get(p.sub_category_id) ??
            p.sub_category?.name ??
            'General';
        }
        // 3. Super-sub-category belongs to an ETK sub-category
        else if (
          p.super_sub_category_id &&
          etkSuperSubIds.has(p.super_sub_category_id)
        ) {
          label = superSubToSubName.get(p.super_sub_category_id) ?? 'General';
        }

        if (!label) return null;

        // Pick only the fields the client uses
        const slim: Record<string, unknown> = { subcategory_label: label };
        for (const key of PRODUCT_FIELDS) {
          if (key in p) slim[key] = p[key as keyof RawProduct];
        }
        return slim;
      })
      .filter(Boolean);

    // ── Subcategory list for filter tabs ──
    const subcategoryList = etkSubcategories.map(
      (sc: { id: string; name: string; slug: string; image_url: string }) => ({
        id: sc.id,
        name: sc.name,
        slug: sc.slug,
        image_url: sc.image_url,
      })
    );

    const body = { products: etkProducts, subcategories: subcategoryList };

    return NextResponse.json(body, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to reach upstream API' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
