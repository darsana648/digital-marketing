"use client";

import { Icon, type IconName } from "@/components/Icon";
import { send } from "@/lib/browser";

export function ShareLinks({ title, url }: { title: string; url: string }) {
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links: { name: string; icon: IconName; look: string; href: string }[] = [
    { name: "Facebook", icon: "facebook-solid", look: "fb", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "X", icon: "x", look: "x", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: "LinkedIn", icon: "linkedin-solid", look: "in", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "WhatsApp", icon: "whatsapp", look: "wa", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      send("smec:toast", "✓ Link copied");
    } catch {
      send("smec:toast", "Copy failed, please copy from the address bar");
    }
  };
  return (
    <div className="post-share">
      <span className="post-foot__label">Share:</span>
      {links.map(({ name, icon, look, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener" aria-label={`Share on ${name}`} className={`post-share__btn post-share__btn--${look}`}><Icon name={icon} className="" /></a>
      ))}
      <button type="button" aria-label="Copy link" className="post-share__btn" onClick={copy}><Icon name="link" className="" /></button>
    </div>
  );
}
