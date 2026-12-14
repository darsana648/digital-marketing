"use client";

import { useState } from "react";
import { Arrow } from "@/components/Button";
import { placements } from "@/lib/placements";
import { PlacementCard } from "./PlacementCard";

const FIRST = 10, MORE = 5;

export function PlacementGrid() {
  const [shown, setShown] = useState(FIRST);
  return (
    <>
      <div className="posters">
        {placements.slice(0, shown).map((p, i) => (
          <div key={i} className={`poster-wrap${i >= FIRST ? " is-new" : ""}`} style={{ "--i": i < FIRST ? i : (i - FIRST) % MORE }}>
            <PlacementCard placement={p} />
          </div>
        ))}
      </div>
      {shown < placements.length && (
        <div className="center"><button type="button" className="btn btn--line" onClick={() => setShown(shown + MORE)}>Load more <Arrow>↓</Arrow></button></div>
      )}
    </>
  );
}
