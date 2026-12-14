"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { prefersReducedMotion, useMediaQuery } from "@/lib/browser";
import { navLinks, whatsappUrl } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [look, setLook] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setLook(headerLook());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <>
      <header className={`nav${look}`} id="top">
        <div className="container nav__inner">
          <Logo className="nav__logo" preload />
          <nav className="nav__links" aria-label="Main">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} {...current(pathname === href)}>{label}</Link>
            ))}
          </nav>
          <div className="nav__cta"><ButtonLink href="/contact" arrow>Enquire</ButtonLink></div>
          <button type="button" className="nav__toggle" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobileMenu" onClick={() => setMenuOpen(true)}>
            <span /><span />
          </button>
        </div>
      </header>
      <MobileMenu pathname={pathname} open={menuOpen} onClosed={() => setMenuOpen(false)} />
    </>
  );
}

/** The header takes the colour of the section behind it, so it always blends into the page. */
function headerLook() {
  if (window.scrollY <= 40) return "";
  const middle = 40, fadeEnd = 125; // px from the top of the window
  const white = [...document.querySelectorAll("main .section--off")].map((section) => section.getBoundingClientRect());
  const onWhite = white.some(({ top, bottom }) => top <= middle && bottom > middle);
  const atEdge = white.some(({ top, bottom }) => [top, bottom].some((y) => y > middle && y < fadeEnd));
  return ` is-scrolled${onWhite ? " is-white" : ""}${atEdge ? " is-edge" : ""}`;
}

const current = (on: boolean) => (on ? { className: "is-active", "aria-current": "page" as const } : {});

/** Side panel for phones and tablets. Closes with the X, Esc, a tap outside, a link, or when the screen gets wide. */
function MobileMenu({ pathname, open, onClosed }: { pathname: string; open: boolean; onClosed: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const wide = useMediaQuery("(min-width: 1025px)");

  useEffect(() => {
    const menu = ref.current;
    if (open && menu && !menu.open) menu.showModal();
  }, [open]);

  useEffect(() => {
    if (wide) ref.current?.close();
  }, [wide]);

  const close = () => {
    if (closing || !ref.current?.open) return;
    setClosing(true);
    setTimeout(() => ref.current?.close(), prefersReducedMotion() ? 0 : 260);
  };
  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    const target = e.target as Element;
    if (target === e.currentTarget || target.closest("a")) close();
  };

  return (
    <dialog
      ref={ref}
      id="mobileMenu"
      className={`drawer${closing ? " is-closing" : ""}`}
      aria-label="Menu"
      onClick={onClick}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClose={() => { setClosing(false); onClosed(); }}
    >
      <div className="drawer__head">
        <button type="button" className="drawer__close" aria-label="Close menu" onClick={close}><Icon name="close" /></button>
      </div>
      <nav className="drawer__links" aria-label="Mobile">
        {navLinks.map(({ href, label }, n) => (
          <Link key={href} href={href} style={{ "--i": n }} {...current(pathname === href)}>
            <span>{label}</span><i aria-hidden="true">→</i>
          </Link>
        ))}
      </nav>
      <div className="drawer__foot">
        <ButtonLink href="/contact" block arrow>Enquire now</ButtonLink>
        <ButtonLink href={whatsappUrl} look="line" block target="_blank" rel="noopener">Chat on WhatsApp</ButtonLink>
      </div>
    </dialog>
  );
}
