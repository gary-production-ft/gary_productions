"use client";

import { useEffect, useState } from "react";

export function OpeningSequence() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("gp_intro_seen");
    if (reduced || seen) return;

    const raf = requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => {
      sessionStorage.setItem("gp_intro_seen", "1");
      setVisible(false);
    }, 1400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Gary Production initialization"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000] px-6"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center border border-[#FFFFFF] bg-[#0A0A0A] font-mono text-base font-bold text-[#FFFFFF]">
          GP
        </span>
        <div>
          <p className="font-[family-name:var(--font-syne)] text-xl font-extrabold tracking-[0.2em] text-[#FFFFFF] uppercase">
            Gary Production
          </p>
          <p className="font-mono text-xs tracking-[0.16em] text-[#C7C9CC]">
            SYSTEMS // DIGITAL PRODUCTS
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          sessionStorage.setItem("gp_intro_seen", "1");
          setVisible(false);
        }}
        className="mt-8 min-h-[44px] border border-[#C7C9CC/25] bg-[#0A0A0A] px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#C7C9CC] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
      >
        Skip Intro
      </button>
    </div>
  );
}
