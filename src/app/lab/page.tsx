"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LabPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [frequency, setFrequency] = useState(3);
  const [amplitude, setAmplitude] = useState(36);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phase = 0;
    let rafId = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "#C7C9CC/25";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const y =
          h / 2 +
          Math.sin((x / w) * Math.PI * 2 * frequency + phase) * amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!reducedMotion) {
        phase += 0.04;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [frequency, amplitude]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFFFFF]">
          Digital Laboratory
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#FFFFFF] uppercase sm:text-5xl">
          Interactive Experiments
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#C7C9CC]">
          A sandbox for real-time graphics, adaptive game mechanics, and
          engineering prototypes.
        </p>
      </div>

      {/* Live Interactive Harmonic Signal Lab */}
      <div className="mt-10 border border-[#C7C9CC/25] bg-[#0A0A0A] p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-xs text-[#FFFFFF]">
              LAB_01 // HARMONIC_SIGNAL_SYNTH
            </span>
            <h2 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-bold text-[#FFFFFF]">
              Real-Time Waveform Canvas
            </h2>
          </div>
          <div className="flex flex-wrap gap-6 font-mono text-xs text-[#C7C9CC]">
            <label className="flex items-center gap-2">
              FREQ: {frequency}
              <input
                type="range"
                min={1}
                max={10}
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="accent-[#FFFFFF]"
              />
            </label>
            <label className="flex items-center gap-2">
              AMP: {amplitude}
              <input
                type="range"
                min={10}
                max={70}
                value={amplitude}
                onChange={(e) => setAmplitude(Number(e.target.value))}
                className="accent-[#FFFFFF]"
              />
            </label>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={960}
          height={200}
          className="mt-6 h-48 w-full border border-[#C7C9CC/25] bg-[#000000]"
        />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Link
          href="/work/echo-game"
          className="group border border-[#C7C9CC/25] bg-[#0A0A0A] p-6 hover:border-[#FFFFFF]"
        >
          <span className="font-mono text-xs text-[#FFFFFF]">EXPERIMENT // 02</span>
          <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF]">
            ECHO — Adaptive Browser Game
          </h3>
          <p className="mt-2 text-sm text-[#C7C9CC]">
            An experimental browser game that learns how you play.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#FFFFFF]">
            Inspect Case Study <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/work/code-roaster"
          className="group border border-[#C7C9CC/25] bg-[#0A0A0A] p-6 hover:border-[#FFFFFF]"
        >
          <span className="font-mono text-xs text-[#FFFFFF]">EXPERIMENT // 03</span>
          <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF]">
            Code Roaster (Desi Edition)
          </h3>
          <p className="mt-2 text-sm text-[#C7C9CC]">
            Paste your code, get roasted, walk away with the fix.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#FFFFFF]">
            Inspect Case Study <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
