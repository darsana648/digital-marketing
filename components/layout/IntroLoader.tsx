"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { INTRO_KEY } from "@/lib/intro";

/** A short counter, then the curtain lifts. Hidden by CSS unless <html> has the class "intro". */
export function IntroLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* private mode: show it again next time */ }
    if (!root.classList.contains("intro")) return;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(Math.max((now - t0) / 1100, 0), 1);
      if (number.current) number.current.textContent = String(Math.round(100 * (1 - Math.pow(1 - p, 3)))).padStart(3, "0");
      if (p < 1) { frame = requestAnimationFrame(step); return; }
      ref.current?.classList.add("is-done");
      timer = setTimeout(() => root.classList.remove("intro"), 1000);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="loader" aria-hidden="true" ref={ref}>
      <span className="loader__logo"><Image src="/images/brand/smec-logo.png" alt="" width={730} height={112} sizes="260px" /></span>
      <div className="loader__row"><p>Digital marketing, taught by people who do it every day.</p><span className="loader__num" ref={number}>000</span></div>
    </div>
  );
}
