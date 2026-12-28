"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { OrbitScene } from "@/components/orbit/OrbitScene";
import { ORBIT_MESSAGES, type OrbitSectionKey } from "@/config/orbit-messages";

export function OrbitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<OrbitScene | null>(null);
  const pathname = usePathname();

  const [webglReady, setWebglReady] = useState(true);
  const [activeSection, setActiveSection] = useState<OrbitSectionKey>("hero");
  const [messageIndex, setMessageIndex] = useState(0);
  const [messageVisible, setMessageVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let orbit: OrbitScene;
    try {
      orbit = new OrbitScene({
        canvas,
        lowPower: isMobile,
        reducedMotion,
      });
      sceneRef.current = orbit;
    } catch {
      const raf = requestAnimationFrame(() => setWebglReady(false));
      return () => cancelAnimationFrame(raf);
    }

    let lastActivity = performance.now();
    let hasVisibleAnchor = true;
    let needsReducedRender = true;

    const markActive = () => {
      lastActivity = performance.now();
      needsReducedRender = true;
    };

    const updateAnchor = () => {
      markActive();
      const anchors = Array.from(
        document.querySelectorAll<HTMLElement>("[data-orbit-anchor]")
      );
      if (anchors.length === 0) {
        hasVisibleAnchor = false;
        orbit.setTargetFromScreenRect(null);
        return;
      }

      const viewportCenter = window.innerHeight * 0.45;
      let bestEl: HTMLElement | null = null;
      let bestDist = Infinity;

      for (const el of anchors) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - viewportCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestEl = el;
        }
      }

      if (!bestEl) {
        hasVisibleAnchor = false;
        orbit.setTargetFromScreenRect(null);
        return;
      }

      hasVisibleAnchor = true;
      const rect = bestEl.getBoundingClientRect();
      const key = (bestEl.dataset.orbitKey as OrbitSectionKey) || "default";
      setActiveSection(key);
      orbit.setTargetFromScreenRect(rect);
    };

    const onPointerMove = (e: PointerEvent) => {
      markActive();
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      orbit.setPointer(nx, ny);
    };

    const onResize = () => {
      orbit.setViewport(window.innerWidth, window.innerHeight);
      updateAnchor();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", markActive, { passive: true });
    window.addEventListener("keydown", markActive, { passive: true });
    window.addEventListener("scroll", updateAnchor, { passive: true });
    window.addEventListener("resize", onResize);

    // Initial anchor sync
    const initTimer = setTimeout(updateAnchor, 60);

    let rafId = 0;
    const start = performance.now();
    let lastFrameTime = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden || !hasVisibleAnchor) return;

      if (reducedMotion) {
        if (!needsReducedRender) return;
        needsReducedRender = false;
        orbit.render((now - start) / 1000);
        return;
      }

      // Drop to ~15 fps after 3 seconds without input
      const isIdle = now - lastActivity > 3000;
      if (isIdle && now - lastFrameTime < 66) return;
      lastFrameTime = now;

      orbit.render((now - start) / 1000);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", markActive);
      window.removeEventListener("keydown", markActive);
      window.removeEventListener("scroll", updateAnchor);
      window.removeEventListener("resize", onResize);
      orbit.dispose();
      sceneRef.current = null;
    };
  }, [pathname]);

  const handleActivate = () => {
    sceneRef.current?.triggerRipple();
    const pool = ORBIT_MESSAGES[activeSection] ?? ORBIT_MESSAGES.default;
    setMessageIndex((prev) => (prev + 1) % pool.length);
    setMessageVisible(true);
  };

  const currentMessages = ORBIT_MESSAGES[activeSection] ?? ORBIT_MESSAGES.default;
  const currentMessage = currentMessages[messageIndex % currentMessages.length];

  return (
    <>
      {webglReady && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 h-full w-full"
        />
      )}

      {/* Keyboard-focusable Orbit control & dismissible message */}
      <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
        {messageVisible && (
          <div
            role="status"
            className="pointer-events-auto flex max-w-xs items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-[#FFFFFF] shadow-2xl backdrop-blur-xl"
          >
            <span>{currentMessage}</span>
            <button
              type="button"
              onClick={() => setMessageVisible(false)}
              aria-label="Dismiss Orbit message"
              className="shrink-0 text-[#C7C9CC] hover:text-[#FFFFFF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleActivate}
          aria-label="Activate GP Orbit companion"
          className="pointer-events-auto min-h-[44px] rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFFFFF] shadow-xl backdrop-blur-xl transition-all hover:scale-105 hover:border-white/50 hover:bg-white/20"
        >
          GP ORBIT
        </button>
      </div>
    </>
  );
}
