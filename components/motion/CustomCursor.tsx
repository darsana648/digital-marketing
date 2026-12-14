"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/browser";

/** A dot that follows the mouse, plus a ring that eases after it and grows over links. Desktop only. */
export function CustomCursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current, ring = ringRef.current;
    if (!enabled || !dot || !ring) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2, x = mouseX, y = mouseY, frame = 0;
    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.translate = `${mouseX}px ${mouseY}px`;
    };
    const follow = () => {
      x += (mouseX - x) * 0.16;
      y += (mouseY - y) * 0.16;
      ring.style.translate = `${x}px ${y}px`;
      frame = requestAnimationFrame(follow);
    };
    const onOver = (e: PointerEvent) =>
      ring.classList.toggle("is-link", e.target instanceof Element && !!e.target.closest("a, button, summary, label"));
    const hide = () => ring.classList.add("is-hidden");
    const show = () => ring.classList.remove("is-hidden");

    follow();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", hide);
    root.addEventListener("pointerenter", show);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", hide);
      root.removeEventListener("pointerenter", show);
      root.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true"><span /></div>
    </>
  );
}
