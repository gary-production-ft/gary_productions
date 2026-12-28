"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface ShowreelPlayerProps {
  src: string;
}

export function ShowreelPlayer({ src }: ShowreelPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [manualOnly, setManualOnly] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(conn?.saveData);

    if (reducedMotion || saveData) {
      const raf = requestAnimationFrame(() => setManualOnly(true));
      return () => cancelAnimationFrame(raf);
    }

    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { rootMargin: "120px 0px", threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setPlaying(true)).catch(() => {});
  };

  return (
    <div
      ref={containerRef}
      className="relative mt-6 aspect-video w-full overflow-hidden border border-[#C7C9CC] bg-[#000000]"
    >
      <video
        ref={videoRef}
        src={src}
        preload="none"
        muted
        loop
        playsInline
        controls={playing || manualOnly}
        className="h-full w-full object-cover"
      />

      {manualOnly && !playing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#000000]/80 p-6 text-center">
          <button
            type="button"
            onClick={handleManualPlay}
            aria-label="Play studio showreel"
            className="inline-flex min-h-[48px] items-center gap-2 border border-[#FFFFFF]/40 bg-[#FFFFFF] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#000000]"
          >
            <Play className="h-4 w-4" /> Play Showreel
          </button>
        </div>
      )}
    </div>
  );
}
