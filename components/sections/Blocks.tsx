import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Arrow } from "@/components/Button";
import { CountUp, type CountUpProps } from "@/components/motion/CountUp";

/* Small repeated blocks: statistics, numbered points, rows, questions, lists. */

type Stat = { label: string; text?: string } & Partial<CountUpProps>;

/** A row of big numbers. Give `value` to count up, or `text` for a fixed number. */
export const Stats = ({ items, style }: { items: Stat[]; style?: CSSProperties }) => (
  <div className="figures" style={style}>
    {items.map(({ label, text, value, ...count }) => (
      <div className="stat reveal" key={label}>
        {value === undefined ? <span className="stat__num">{text}</span> : <CountUp value={value} {...count} />}
        <span className="stat__label">{label}</span>
      </div>
    ))}
  </div>
);

type Point = { tag?: string; title: string; text: string };

/** Numbered points in a grid. `tag` replaces the number. */
export const Points = ({ items, columns = 4 }: { items: Point[]; columns?: 3 | 4 }) => (
  <ul className={`points${columns === 3 ? " points--3" : ""}`}>
    {items.map(({ tag, title, text }, n) => (
      <li className="point reveal" key={title}><span className="point__no">{tag ?? twoDigits(n)}</span><h3>{title}</h3><p>{text}</p></li>
    ))}
  </ul>
);

type RowProps = { no: string; title: string; text: string };

/** A full-width row that links somewhere. `image` follows the pointer on desktop. */
export const RowLink = ({ no, title, text, href, go, image }: RowProps & { href: string; go: string; image: string }) => (
  <Link href={href} className="row reveal" data-img={image}><RowBody no={no} title={title} text={text} go={go} /></Link>
);

export const RowBody = ({ no, title, text, go }: RowProps & { go?: string }) => (
  <><span className="row__no">{no}</span><h3>{title}</h3><p>{text}</p>{go ? <span className="row__go">{go} <Arrow /></span> : <span />}</>
);

export const TickList = ({ items }: { items: string[] }) => <ul className="ticks">{items.map((item) => <li key={item}>{item}</li>)}</ul>;

type Question = { title: ReactNode; body: ReactNode; open?: boolean };

/** Questions (or modules) that open and close. */
export const Accordion = ({ items }: { items: Question[] }) => (
  <div className="faq">
    {items.map(({ title, body, open }, n) => <details key={n} open={open}><summary>{title}</summary><div>{body}</div></details>)}
  </div>
);

export const twoDigits = (index: number) => String(index + 1).padStart(2, "0");
