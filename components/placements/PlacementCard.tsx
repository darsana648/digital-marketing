import Image from "next/image";
import type { Placement } from "@/lib/placements";

const sizes = "(max-width: 600px) 46vw, (max-width: 1024px) 32vw, 260px";

/** `copy` marks the duplicate cards that make the home wall loop. */
export function PlacementCard({ placement: p, copy = false }: { placement: Placement; copy?: boolean }) {
  const label = `${p.name}, placed as ${p.role}`;
  if (p.image) {
    return (
      <div className="pcard pcard--img" aria-hidden={copy || undefined}>
        <Image src={p.image} alt={label} width={800} height={1000} sizes={sizes} />
      </div>
    );
  }
  return (
    <div className="pcard" role="img" aria-label={label} aria-hidden={copy || undefined}>
      {p.photo && <Image className="pcard__photo" src={p.photo} alt="" width={400} height={400} sizes={sizes} />}
      <div className="pcard__top"><span className="pcard__tag">{p.headline ?? "Placed"}</span><span className="pcard__brand">SMEC</span></div>
      <div className="pcard__info"><b>{p.name}</b><span>{p.role}</span>{p.salary && <em>₹{p.salary}</em>}</div>
    </div>
  );
}
