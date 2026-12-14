import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const Arrow = ({ children = "→" }: { children?: ReactNode }) => <span className="arrow">{children}</span>;

type Props = ComponentProps<typeof Link> & {
  look?: "solid" | "line" | "white" | "line-white" | "primary" | "ghost";
  size?: "lg";
  block?: boolean;
  arrow?: boolean;
};

/** A link that looks like a button. Use <a target="_blank"> links by passing target and rel. */
export function ButtonLink({ look = "solid", size, block, arrow, className = "", children, ...link }: Props) {
  const classes = ["btn", `btn--${look}`, size && `btn--${size}`, block && "btn--block", className].filter(Boolean).join(" ");
  return <Link {...link} className={classes}>{children}{arrow && <> <Arrow /></>}</Link>;
}

/** A plain text link with an arrow. */
export const ArrowLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="link">{children} <Arrow /></Link>
);
