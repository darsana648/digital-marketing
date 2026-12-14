"use client";

import { Fragment, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/browser";

/** A large paragraph whose words light up as the page scrolls past it. */
export function RevealStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll(".rw")];
    if (prefersReducedMotion()) {
      words.forEach((w) => w.classList.add("on"));
      return;
    }
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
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

  return (
    <p className="statement" data-reveal-text="" ref={ref}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}><span className="rw">{word}</span>{" "}</Fragment>
      ))}
    </p>
  );
}
