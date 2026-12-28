"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { METALLIC_SPRING } from "@/lib/motion";

interface MetallicCardProps {
  children: ReactNode;
  className?: string;
}

export function MetallicCard({ children, className = "" }: MetallicCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [tiltEnabled, setTiltEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = requestAnimationFrame(() => setTiltEnabled(finePointer && !reducedMotion));
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 4, ry: nx * 4 });
  };

  const handleLeave = () => {
    if (tiltEnabled) setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.985 }}
      animate={tiltEnabled ? { rotateX: tilt.rx, rotateY: tilt.ry } : undefined}
      transition={METALLIC_SPRING}
      style={tiltEnabled ? { transformPerspective: 900 } : undefined}
      className={`metallic-sweep relative overflow-hidden border border-[#C7C9CC]/25 bg-[#000000] transition-colors hover:border-[#FFFFFF]/60 ${className}`}
    >
      {children}
    </motion.div>
  );
}
