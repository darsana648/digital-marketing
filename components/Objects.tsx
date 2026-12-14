import type { ReactNode } from "react";

/* Decorative floating shapes. They are hidden from screen readers; the
   motion is in globals.css (float, spin) and PageMotion (mouse, scroll). */

/** Where a shape sits: "top right bottom left", like the CSS inset property. */
type Spot = { size: number; at: string };

type ObjProps = {
  kind: "blob is-soft" | "star" | "ring" | "orbit" | "spark" | "dots" | "wire" | "metal";
  desktop: Spot;
  /** Phones and tablets get a smaller copy, placed where there is no text */
  phone: Spot;
  depth: number;
  turn?: number;
  children?: ReactNode;
};

const Obj = ({ kind, desktop, phone, depth, turn, children }: ObjProps) => (
  <span
    className={`obj obj--${kind}`}
    style={{ "--size-lg": `${desktop.size}px`, "--at-lg": desktop.at, "--size-sm": `${phone.size}px`, "--at-sm": phone.at }}
    data-depth={depth}
    data-rot={turn}
  >
    <i>{children}</i>
  </span>
);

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
const Wire = () => (
  <span className="wire">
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
    <Obj kind="blob is-soft" desktop={{ size: 460, at: "-12% -12% auto auto" }} phone={{ size: 280, at: "-70px -100px auto auto" }} depth={0.2} />
    <Obj kind="star" desktop={{ size: 74, at: "17% 7% auto auto" }} phone={{ size: 24, at: "122px 34px auto auto" }} depth={0.3} turn={0.15}><Spark /></Obj>
    <Obj kind="ring" desktop={{ size: 170, at: "11% 3.4% auto auto" }} phone={{ size: 52, at: "108px 20px auto auto" }} depth={0.3}><Circle /></Obj>
    <Obj kind="orbit" desktop={{ size: 170, at: "11% 3.4% auto auto" }} phone={{ size: 52, at: "108px 20px auto auto" }} depth={0.3} />
    <Obj kind="dots" desktop={{ size: 216, at: "auto auto 24% 4%" }} phone={{ size: 130, at: "auto 8px 122px auto" }} depth={0.25} />
    <Obj kind="spark" desktop={{ size: 28, at: "118px auto auto 47%" }} phone={{ size: 16, at: "120px 92px auto auto" }} depth={0.2}><Spark /></Obj>
  </Layer>
);

/** `simple` leaves out the ring, its orbiting dot and the dots (used on Placements). */
export const PageHeroObjects = ({ simple = false }: { simple?: boolean }) => (
  <Layer>
    <Obj kind="blob is-soft" desktop={{ size: 420, at: "-18% -10% auto auto" }} phone={{ size: 260, at: "-70px -100px auto auto" }} depth={0.2} />
    <Obj kind="star" desktop={{ size: 50, at: "138px 8% auto auto" }} phone={{ size: 28, at: "121px 37px auto auto" }} depth={0.3} turn={0.15}><Burst /></Obj>
    {!simple && <Obj kind="ring" desktop={{ size: 110, at: "108px calc(8% - 30px) auto auto" }} phone={{ size: 66, at: "102px 18px auto auto" }} depth={0.3}><Circle /></Obj>}
    {!simple && <Obj kind="orbit" desktop={{ size: 110, at: "108px calc(8% - 30px) auto auto" }} phone={{ size: 66, at: "102px 18px auto auto" }} depth={0.3} />}
    <Obj kind="spark" desktop={{ size: 24, at: "116px auto auto 54%" }} phone={{ size: 14, at: "104px 104px auto auto" }} depth={0.2}><Spark /></Obj>
    {!simple && <Obj kind="dots" desktop={{ size: 160, at: "auto auto 6% -90px" }} phone={{ size: 110, at: "auto -62px 12px auto" }} depth={0.25} />}
  </Layer>
);

export const DarkSectionObjects = () => (
  <Layer>
    <Obj kind="blob is-soft" desktop={{ size: 380, at: "auto auto -25% -8%" }} phone={{ size: 260, at: "auto auto -90px -100px" }} depth={0.2} />
    <Obj kind="star" desktop={{ size: 56, at: "10% 4% auto auto" }} phone={{ size: 22, at: "38px 116px auto auto" }} depth={0.3} turn={0.2}><Spark /></Obj>
    <Obj kind="wire" desktop={{ size: 190, at: "auto -2% -7% auto" }} phone={{ size: 56, at: "20px 28px auto auto" }} depth={0.2}><Wire /></Obj>
    <Obj kind="ring" desktop={{ size: 170, at: "-12% auto auto -4%" }} phone={{ size: 110, at: "-58px auto auto -46px" }} depth={0.2}><Circle /></Obj>
  </Layer>
);

export const CtaObjects = () => (
  <Layer>
    <Obj kind="ring" desktop={{ size: 240, at: "auto 24% -20% auto" }} phone={{ size: 130, at: "auto -44px -50px auto" }} depth={0.2}><Circle /></Obj>
    <Obj kind="wire" desktop={{ size: 170, at: "34% 4% auto auto" }} phone={{ size: 72, at: "38px 34px auto auto" }} depth={0.2}><Wire /></Obj>
    <Obj kind="dots" desktop={{ size: 190, at: "10% auto auto 44%" }} phone={{ size: 120, at: "30px auto auto 18px" }} depth={0.2} />
  </Layer>
);

/** The chrome 3D block beside the academy text on the home page. */
export const MetalObject = () => (
  <Layer>
    <Obj kind="metal" desktop={{ size: 225, at: "28% auto auto 2.5%" }} phone={{ size: 112, at: "26px 20px auto auto" }} depth={0.2}>
      <span className="metal">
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
