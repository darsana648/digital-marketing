import { useSyncExternalStore } from "react";

/** True while the media query matches. Always false on the server. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasFinePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Small messages between components that sit in different parts of a page. */
type Messages = {
  /** Show a short notice at the bottom of the screen */
  "smec:toast": string;
  /** A link asked for this course to be chosen in the enquiry form */
  "smec:course": string;
  /** A link asked for this service to be ticked in the work enquiry form */
  "smec:service": string;
};

export function send<K extends keyof Messages>(type: K, detail: Messages[K]) {
  window.dispatchEvent(new CustomEvent(type, { detail }));
}

export function listen<K extends keyof Messages>(type: K, handler: (detail: Messages[K]) => void) {
  const onEvent = (event: Event) => handler((event as CustomEvent<Messages[K]>).detail);
  window.addEventListener(type, onEvent);
  return () => window.removeEventListener(type, onEvent);
}
