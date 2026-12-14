"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/browser";

/**
 * Scroll and pointer motion shared by every page. It sits in the root layout
 * and looks at the new page after each navigation.
 */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const stopReveals = startReveals();
    const stopObjects = startObjects();
    return () => {
      stopReveals();
      stopObjects();
    };
  }, [pathname]);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const stops = [startMagneticButtons(), startCardTilt(), startRowPhotos()];
    return () => stops.forEach((stop) => stop());
  }, []);

  return null;
}

/* Adds .is-visible once, when an element scrolls into view. Photos open as
   soon as their edge appears, so there is never an empty gap on a phone. */
function startReveals() {
  const watch = (selector: string, options: IntersectionObserverInit) => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }),
      options,
    );
    document.querySelectorAll(selector).forEach((el) => {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    });
    return () => observer.disconnect();
  };
  const stopText = watch(".reveal, .split-words", { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  const stopPhotos = watch(".img-reveal", { threshold: 0 });
  return () => {
    stopText();
    stopPhotos();
  };
}

/* Floating objects: each .objs layer fades in with its section. data-depth
   follows the mouse (deeper = moves more); data-rot turns with the scroll.
   The float and spin themselves are pure CSS. */
function startObjects() {
  const layers = document.querySelectorAll(".objs");
  if (!layers.length) return () => {};

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    }),
    { threshold: 0.05 },
  );
  layers.forEach((layer) => observer.observe(layer));
  if (prefersReducedMotion()) return () => observer.disconnect();

  // drift is measured from each object's own section, so objects far down the page stay in place
  const objects = [...document.querySelectorAll<HTMLElement>(".obj[data-depth], .obj[data-rot]")].map((el) => ({
    el,
    section: el.closest(".objs")?.parentElement ?? document.body,
    depth: Number(el.dataset.depth ?? 0),
    turn: Number(el.dataset.rot ?? 0),
  }));
  let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0;
  const onMove = (e: PointerEvent) => {
    targetX = e.clientX / window.innerWidth - 0.5;
    targetY = e.clientY / window.innerHeight - 0.5;
  };
  const tick = () => {
    x += (targetX - x) * 0.06;
    y += (targetY - y) * 0.06;
    const middle = window.innerHeight * 0.5;
    const tops = new Map<Element, number>();
    objects.forEach(({ el, section, depth, turn }) => {
      if (!tops.has(section)) tops.set(section, section.getBoundingClientRect().top);
      const rel = middle - tops.get(section)!; // 0 when the section top is mid-screen
      if (depth) el.style.translate = `${(x * depth * 120).toFixed(1)}px ${(y * depth * 120 - rel * depth * 0.12).toFixed(1)}px`;
      if (turn) el.style.rotate = `${(rel * turn).toFixed(1)}deg`;
    });
    frame = requestAnimationFrame(tick);
  };
  if (hasFinePointer()) window.addEventListener("pointermove", onMove, { passive: true });
  tick();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onMove);
  };
}

/* Follows the pointer across all elements that match, including ones added later */
function trackPointer(selector: string, over: (el: HTMLElement, e: PointerEvent, entered: boolean) => void, out: (el: HTMLElement) => void) {
  let current: HTMLElement | null = null;
  const onMove = (e: PointerEvent) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>(selector) : null;
    const entered = el !== current;
    if (entered && current) out(current);
    current = el;
    if (el) over(el, e, entered);
  };
  const onLeave = () => {
    if (current) out(current);
    current = null;
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    onLeave();
    document.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
  };
}

/* Buttons lean towards the pointer */
function startMagneticButtons() {
  return trackPointer(
    ".btn",
    (btn, e) => {
      const r = btn.getBoundingClientRect();
      btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    },
    (btn) => { btn.style.translate = ""; },
  );
}

/* Blog cards tilt in 3D */
function startCardTilt() {
  return trackPointer(
    ".tilt3d",
    (card, e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("is-tilting");
      card.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * 11).toFixed(2)}deg`);
    },
    (card) => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    },
  );
}

/* Rows with data-img show a floating photo that follows the pointer */
function startRowPhotos() {
  const peek = document.createElement("div");
  const img = document.createElement("img");
  peek.className = "peek";
  img.alt = "";
  peek.append(img);
  document.body.append(peek);

  let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
  const follow = () => {
    x += (targetX - x) * 0.14;
    y += (targetY - y) * 0.14;
    peek.style.translate = `${x}px ${y}px`;
    frame = requestAnimationFrame(follow);
  };
  const stop = trackPointer(
    "[data-img]",
    (row, e, entered) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!entered) return;
      img.src = row.dataset.img!;
      x = targetX;
      y = targetY;
      peek.classList.add("is-on");
      cancelAnimationFrame(frame);
      follow();
    },
    () => {
      peek.classList.remove("is-on");
      cancelAnimationFrame(frame);
    },
  );
  return () => {
    stop();
    cancelAnimationFrame(frame);
    peek.remove();
  };
}
