"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/browser";

export type CountUpProps = {
  value: number;
  from?: number;
  decimals?: number;
  suffix?: string;
  /** No thousands separator (for years) */
  plain?: boolean;
};

/**
 * A number that counts up when it is on screen. Cards in a row start one
 * after another. It resets when it leaves the screen, so it counts again on
 * the way back.
 */
export function CountUp({ value, from = 0, decimals = 0, suffix = "", plain = false }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const card = el.closest<HTMLElement>(".stat");
    const show = (n: number, progress: number) => {
      el.textContent = format(n, { decimals, suffix, plain });
      card?.style.setProperty("--p", String(progress));
    };
    const delay = card?.parentElement ? [...card.parentElement.children].indexOf(card) * 150 : 0;
    let frame = 0;
    let running = false;

    const start = () => {
      if (running) return;
      running = true;
      let t0: number | null = null;
      const tick = (now: number) => {
        t0 ??= now + delay;
        const p = Math.min(Math.max((now - t0) / 2000, 0), 1);
        const eased = 1 - Math.pow(1 - p, 4);
        show(from + (value - from) * eased, eased);
        if (p < 1) frame = requestAnimationFrame(tick);
        else el.classList.add("is-done");
      };
      frame = requestAnimationFrame(tick);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      running = false;
      el.classList.remove("is-done");
      show(from, 0);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) start();
        else if (!entry.isIntersecting) reset();
      },
      { threshold: [0, 0.6] },
    );
    reset();
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, from, decimals, suffix, plain]);

  return (
    <span className="stat__num" ref={ref}>
      {format(value, { decimals, suffix, plain })}
    </span>
  );
}

function format(n: number, { decimals, suffix, plain }: { decimals: number; suffix: string; plain: boolean }) {
  const text = plain
    ? String(Math.round(n))
    : n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return text + suffix;
}
