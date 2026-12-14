"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent, type MouseEvent } from "react";
import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { placements } from "@/lib/placements";
import { PlacementCard } from "./PlacementCard";

const KEY = "smec-placements-popup-seen";
const seen = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } };

/**
 * "Our latest placements": opens 2 seconds after a visitor arrives, once per
 * visit, and not on the placements page itself. The bar is a 15 second
 * countdown (in CSS) that closes it; it pauses while the pointer or focus is
 * inside. With reduced motion there is no countdown.
 */
export function PlacementsPopup() {
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (pathname === "/placements" || !placements.length || seen()) return;
    const intro = document.documentElement.classList.contains("intro") ? 2100 : 0; // wait for the intro to finish first
    const timer = setTimeout(() => {
      if (!document.querySelector("dialog[open]")) setOpen(true);
    }, intro + 2000);
    return () => clearTimeout(timer);
  }, [pathname]);

  // the cards are only rendered (and their photos loaded) once it opens
  useEffect(() => {
    if (!open || ref.current?.open) return;
    ref.current?.showModal();
    try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode: show again next time */ }
  }, [open]);

  if (!open) return null;

  const close = () => ref.current?.close();
  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    const target = e.target as Element;
    if (target === e.currentTarget || target.closest("a")) close();
  };

  // the close button gets focus when it opens, which should not stop the countdown
  const onFocus = (e: FocusEvent<HTMLDialogElement>) => {
    const target: Element = e.target;
    if (target !== closeButton.current && target !== e.currentTarget) setPaused(true);
  };

  return (
    <dialog
      ref={ref}
      className={`pmodal${paused ? " is-paused" : ""}`}
      aria-labelledby="pmodalTitle"
      onClick={onClick}
      onClose={() => setOpen(false)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocus={onFocus}
    >
      <div className="pmodal__head">
        <div>
          <p className="pmodal__eyebrow"><span className="dot-live" /> Just placed</p>
          <h2 id="pmodalTitle">Our latest placements</h2>
          <p className="muted">Learners who joined as beginners and left with an offer letter.</p>
        </div>
        <button type="button" className="pmodal__close" aria-label="Close" ref={closeButton} onClick={close}><Icon name="close" /></button>
      </div>
      <div className="pmodal__bar" aria-hidden="true"><i onAnimationEnd={close} /></div>
      <div className="pmodal__body"><div className="pmodal__grid">{placements.slice(0, 10).map((p, i) => <PlacementCard key={i} placement={p} />)}</div></div>
      <div className="pmodal__foot">
        <ButtonLink href="/placements" look="primary" arrow>See all placements</ButtonLink>
        <ButtonLink href="/course#enquire" look="ghost">Start your journey</ButtonLink>
      </div>
    </dialog>
  );
}
