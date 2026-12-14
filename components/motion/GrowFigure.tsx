"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/browser";

/** The home photo: opens from a rounded inset to full width as it scrolls up. */
export function GrowFigure({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - el.getBoundingClientRect().top) / (vh * 0.9), 0), 1);
      el.style.setProperty("--grow", p.toFixed(3));
    };
    const request = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return <figure className={`${className} grow`} ref={ref}>{children}</figure>;
}
