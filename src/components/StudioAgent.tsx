"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";

export function StudioAgent() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = requestAnimationFrame(() => setReducedMotion(rm));

    const onScroll = () => {
      setScrollY(window.scrollY);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (rm) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 4;
      const ny = (e.clientY / window.innerHeight - 0.5) * 3;
      setEyeOffset({ x: nx, y: ny });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  if (hidden) return null;

  // Subtle vertical drift responding to scroll
  const driftY = reducedMotion ? 0 : Math.sin(scrollY * 0.008) * 6;

  return (
    <div
      className="pointer-events-none fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2 sm:right-7 sm:bottom-7"
      style={{ transform: `translate3d(0, ${driftY}px, 0)` }}
    >
      {open && (
        <div className="pointer-events-auto w-64 border border-[#22252B] bg-[#131519]/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-[#22252B] pb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8FF00]">
              GP-01 // Studio Agent
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close agent menu"
              className="text-[#9CA3AF] hover:text-[#F4F3EF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#9CA3AF]">
            Exploring Gary Production. Jump directly to our archive, lab, or
            start a project.
          </p>
          <div className="mt-3 flex flex-col gap-1.5 font-mono text-xs">
            <Link
              href="/work"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border border-[#22252B] bg-[#0B0C0E] px-2.5 py-1.5 text-[#F4F3EF] hover:border-[#C8FF00]"
            >
              <span>Work Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C8FF00]" />
            </Link>
            <Link
              href="/lab"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border border-[#22252B] bg-[#0B0C0E] px-2.5 py-1.5 text-[#F4F3EF] hover:border-[#C8FF00]"
            >
              <span>Digital Lab</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C8FF00]" />
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between bg-[#C8FF00] px-2.5 py-1.5 font-semibold text-[#0B0C0E]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setHidden(true)}
              className="mt-1 text-left font-mono text-[10px] text-[#9CA3AF] hover:text-[#F4F3EF]"
            >
              Dismiss GP-01
            </button>
          </div>
        </div>
      )}

      {/* Compact Metallic GP-01 Unit */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle GP-01 Studio Agent"
        aria-expanded={open}
        className="pointer-events-auto group flex h-12 w-12 items-center justify-center border border-[#22252B] bg-[#131519] shadow-lg transition-colors hover:border-[#C8FF00]"
      >
        {/* Visor */}
        <div className="relative flex h-6 w-8 items-center justify-center border border-[#22252B] bg-[#0B0C0E]">
          <div
            className="flex gap-1.5 transition-transform duration-75"
            style={{
              transform: `translate3d(${eyeOffset.x}px, ${eyeOffset.y}px, 0)`,
            }}
          >
            <span className="h-1.5 w-1.5 bg-[#C8FF00]" />
            <span className="h-1.5 w-1.5 bg-[#C8FF00]" />
          </div>
        </div>
      </button>
    </div>
  );
}
