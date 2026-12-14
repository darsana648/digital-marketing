import { placements } from "@/lib/placements";
import { PlacementCard } from "./PlacementCard";

const durations = [46, 38, 52, 42, 48]; // seconds per loop, one per column
const columns = durations.length;

/**
 * Five columns that scroll forever, alternately up and down. Each column holds
 * its cards twice so the loop is seamless. CSS hides columns on smaller
 * screens, and hovering pauses the wall.
 */
export function PlacementWall() {
  const total = placements.length;
  if (!total) return null;
  const perColumn = Math.max(4, Math.ceil(total / columns));
  return (
    <div className="pwall" role="region" aria-label="Recently placed students">
      {durations.map((seconds, c) => {
        // spread the list across the columns, skipping ahead on wrap so a column never repeats back to back
        const list = Array.from({ length: perColumn }, (_, k) => {
          const n = c + k * columns;
          return placements[(n + Math.floor(n / total)) % total];
        });
        return (
          <div key={c} className={`pwall__col${c % 2 ? " pwall__col--down" : ""}`} style={{ "--dur": `${seconds}s`, "--delay": `-${c * 7}s` }}>
            <div className="pwall__track">
              {list.map((p, i) => <PlacementCard key={i} placement={p} />)}
              {list.map((p, i) => <PlacementCard key={`copy-${i}`} placement={p} copy />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
