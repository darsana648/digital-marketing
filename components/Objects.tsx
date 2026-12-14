import type { CSSProperties, ReactNode } from "react";

/* Decorative floating shapes. They are hidden from screen readers; the
   motion is in globals.css (float, spin) and PageMotion (mouse, scroll). */

type ObjProps = {
  kind: "blob is-soft" | "star" | "ring" | "orbit" | "spark" | "dots" | "wire" | "metal";
  size: number;
  height?: number;
  at: Pick<CSSProperties, "top" | "right" | "bottom" | "left">;
  depth: number;
  turn?: number;
  hideOnPhones?: boolean;
  children?: ReactNode;
};

function Obj({ kind, size, height = size, at, depth, turn, hideOnPhones, children }: ObjProps) {
  return (
    <span
      className={`obj obj--${kind}${hideOnPhones ? " obj--hide-sm" : ""}`}
      style={{ width: size, height, ...at }}
      data-depth={depth}
      data-rot={turn}
    >
      <i>{children}</i>
    </span>
  );
}

const Layer = ({ children }: { children: ReactNode }) => <div className="objs" aria-hidden="true">{children}</div>;

const Spark = () => (
  <svg viewBox="0 0 100 100"><path fill="currentColor" d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" /></svg>
);
const Burst = () => (
  <svg viewBox="0 0 100 100">
    <g fill="currentColor">
      {[0, 45, 90, 135].map((angle) => <rect key={angle} x="44" y="0" width="12" height="100" rx="6" transform={`rotate(${angle} 50 50)`} />)}
    </g>
  </svg>
);
const Circle = () => <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" /></svg>;

const faces = [0, 1, 2, 3, 4, 5];
const Wire = ({ size }: { size: number }) => (
  <span className="wire" style={{ "--s": `${size}px` }}>
    <span className="wire__cube">
      {faces.map((n) => <span className="wire__f" key={n} />)}
      <span className="wire__cube wire__cube--in">{faces.map((n) => <span className="wire__f" key={n} />)}</span>
    </span>
  </span>
);

const bars = [
  { w: 6, h: 1.2, d: 2.4, x: 0, y: 0, z: 0 },
  { w: 2.4, h: 6, d: 1.2, x: 0, y: 0, z: 0 },
  { w: 1.2, h: 2.4, d: 6, x: 0, y: 0, z: 0 },
  { w: 1.8, h: 1.8, d: 1.8, x: 2.6, y: -2.6, z: 1.8 },
];

export const HomeHeroObjects = () => (
  <Layer>
    <Obj kind="blob is-soft" size={460} at={{ top: "-12%", right: "-12%" }} depth={0.2} />
    <Obj kind="star" size={74} at={{ top: "17%", right: "7%" }} depth={0.6} turn={0.15}><Spark /></Obj>
    <Obj kind="ring" size={170} at={{ top: "9%", right: "19%" }} depth={0.3} hideOnPhones><Circle /></Obj>
    <Obj kind="dots" size={180} height={126} at={{ top: "22%", left: "-1%" }} depth={0.25} />
    <Obj kind="spark" size={30} at={{ top: "13%", left: "47%" }} depth={1.1}><Spark /></Obj>
  </Layer>
);

/** `simple` leaves out the ring, orbit and dots (used on Placements). */
export const PageHeroObjects = ({ simple = false }: { simple?: boolean }) => (
  <Layer>
    <Obj kind="blob is-soft" size={420} at={{ top: "-18%", right: "-10%" }} depth={0.2} />
    <Obj kind="star" size={64} at={{ top: "22%", right: "8%" }} depth={0.6} turn={0.15}><Burst /></Obj>
    {!simple && <Obj kind="ring" size={200} at={{ top: "12%", right: "20%" }} depth={0.3} hideOnPhones><Circle /></Obj>}
    {!simple && <Obj kind="orbit" size={130} at={{ top: "48%", right: "5%" }} depth={0.5} hideOnPhones />}
    <Obj kind="spark" size={26} at={{ top: "20%", left: "54%" }} depth={1}><Spark /></Obj>
    {!simple && <Obj kind="dots" size={160} height={110} at={{ bottom: "6%", left: "-1%" }} depth={0.25} />}
  </Layer>
);

export const DarkSectionObjects = () => (
  <Layer>
    <Obj kind="blob is-soft" size={380} at={{ bottom: "-25%", left: "-8%" }} depth={0.2} />
    <Obj kind="star" size={56} at={{ top: "10%", right: "4%" }} depth={0.5} turn={0.2}><Spark /></Obj>
    <Obj kind="wire" size={190} at={{ bottom: "-7%", right: "-2%" }} depth={0.45} hideOnPhones><Wire size={190} /></Obj>
    <Obj kind="ring" size={170} at={{ top: "-12%", left: "-4%" }} depth={0.3} hideOnPhones><Circle /></Obj>
  </Layer>
);

export const CtaObjects = () => (
  <Layer>
    <Obj kind="ring" size={240} at={{ bottom: "-20%", right: "24%" }} depth={0.3}><Circle /></Obj>
    <Obj kind="wire" size={170} at={{ top: "34%", right: "4%" }} depth={0.6} hideOnPhones><Wire size={170} /></Obj>
    <Obj kind="dots" size={190} height={130} at={{ top: "10%", left: "44%" }} depth={0.25} />
  </Layer>
);

/** The chrome 3D block beside the academy text on the home page. */
export const MetalObject = () => (
  <Layer>
    <Obj kind="metal" size={243} at={{ left: "2.5%", top: "24%" }} depth={0.3} hideOnPhones>
      <span className="metal" style={{ "--u": "27px" }}>
        <span className="metal__g">
          {bars.map((b, n) => (
            <span key={n} className="bar" style={{ "--w": b.w, "--h": b.h, "--d": b.d, "--x": b.x, "--y": b.y, "--z": b.z }}>
              {faces.map((f) => <i key={f} />)}
            </span>
          ))}
        </span>
      </span>
    </Obj>
  </Layer>
);
