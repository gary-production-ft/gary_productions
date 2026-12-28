"use client";

import dynamic from "next/dynamic";

const GpOrbitalCanvas = dynamic(
  () => import("@/components/GpOrbitalCanvas").then((m) => m.GpOrbitalCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center border border-[#22252B] bg-[#131519] sm:h-[420px] lg:h-[480px]">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
          Initializing 3D Core...
        </span>
      </div>
    ),
  }
);

export function HeroOrbital() {
  return (
    <div className="relative border border-[#22252B] bg-[#131519]/60">
      <div className="absolute top-3 left-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
        GP // ORBITAL_CORE
      </div>
      <div className="absolute right-3 bottom-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8FF00]">
        INTERACTIVE_3D
      </div>
      <GpOrbitalCanvas />
    </div>
  );
}
