"use client";

import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Autoplay on mount
    video.play().then(() => {
      setIsPlaying(true);
      setShowOverlay(false);
    }).catch(() => {
      setIsPlaying(false);
      setShowOverlay(true);
    });

    const handleTimeUpdate = () => {
      setProgress((video.currentTime / video.duration) * 100 || 0);
    };
    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
      setTimeout(() => setShowOverlay(false), 1500);
    } else {
      video.pause();
      setIsPlaying(false);
      setShowOverlay(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen();
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* ── Ambient background effects ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-[#DC2626]/10 rounded-full blur-[80px] sm:blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-[#DC2626]/8 rounded-full blur-[60px] sm:blur-[100px] animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-[30%] right-[20%] w-[150px] sm:w-[300px] h-[150px] sm:h-[300px] bg-[#ff6b3520] rounded-full blur-[60px] sm:blur-[80px] animate-float" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Radial fade from center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0a0a0a_75%)]" />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#DC2626]/40 rounded-full animate-float-particle"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-8 pb-10 sm:pb-16">
        {/* Badge */}
        <div className="flex justify-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
            </span>
            <span className="text-[13px] font-medium text-white/60 tracking-wide">
              Next-Gen Learning Experience
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-6 animate-fade-in-up animation-delay-200">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            <span className="text-white">Transform Education</span>
            <br />
            <span className="bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#f97316] bg-clip-text text-transparent">
              With Our TrainerKits
            </span>
          </h1>
        </div>

        {/* Subtext */}
        <p className="text-center text-base sm:text-lg text-white/50 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-400 leading-relaxed">
          Premium hands-on trainer kits designed for modern classrooms.
          Empowering students and educators with real-world experimentation.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-14 animate-fade-in-up animation-delay-600">
          <a
            href="/products"
            className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white font-semibold text-[15px] shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_50px_rgba(220,38,38,0.6)] transition-all duration-500 hover:scale-105"
          >
            Explore Products
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
          <a
            href="https://lovosis.in/Contact"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-white/80 hover:text-white font-semibold text-[15px] backdrop-blur-sm hover:bg-white/[0.1] transition-all duration-300 hover:scale-105"
          >
            Get in Touch
          </a>
        </div>

        {/* ── Video Showcase ── */}
        <div className="relative group animate-fade-in-up animation-delay-800">
          {/* Glow behind the video */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#DC2626]/20 via-[#EF4444]/10 to-[#f97316]/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-700" />

          {/* Video Container */}
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111] shadow-2xl shadow-black/40">
            {/* Browser-like top bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a]/80 border-b border-white/[0.06]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-md bg-white/[0.05] text-[12px] text-white/30 font-mono">
                  educational-trainerkits.com/demo
                </div>
              </div>
            </div>

            {/* Video element */}
            <div
              className="relative cursor-pointer aspect-video"
              onClick={togglePlay}
              onMouseEnter={() => isPlaying && setShowOverlay(true)}
              onMouseLeave={() => isPlaying && setShowOverlay(false)}
            >
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src="/Hero.mp4"
                autoPlay
                muted
                playsInline
                loop
                preload="metadata"
                poster=""
              />

              {/* Play overlay */}
              <div
                className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-all duration-500 ${
                  showOverlay
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="relative">
                  {/* Ripple ring */}
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full border-2 border-white/20 animate-ping-slow" />
                    </div>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                    className="relative flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 shadow-[0_0_40px_rgba(0,0,0,0.3)]"
                  >
                    {isPlaying ? (
                      <Pause className="w-8 h-8 text-white" fill="white" />
                    ) : (
                      <Play
                        className="w-8 h-8 text-white ml-1"
                        fill="white"
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom controls bar */}
              <div
                className={`absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 ${
                  showOverlay
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
              >
                {/* Progress bar */}
                <div className="w-full h-1 bg-white/20 rounded-full mb-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] rounded-full transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                      }}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMute();
                      }}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFullscreen();
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Trust badges ── */}
        <div className="mt-10 sm:mt-14 flex flex-col items-center gap-3 sm:gap-4 animate-fade-in-up animation-delay-1000">
          <p className="text-[12px] sm:text-[13px] text-white/30 uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium">
            Trusted by leading institutions
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-10 gap-y-3 sm:gap-y-4">
            {["500+ Colleges", "50,000+ Students", "100+ Products", "15+ Years"].map(
              (stat) => (
                <div key={stat} className="flex items-center gap-2 group">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#DC2626]/60 group-hover:bg-[#DC2626] transition-colors" />
                  <span className="text-sm text-white/40 group-hover:text-white/60 transition-colors font-medium">
                    {stat}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom fade to page bg ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
}
