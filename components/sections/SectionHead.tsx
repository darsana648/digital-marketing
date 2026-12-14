import type { ReactNode } from "react";
import { ArrowLink } from "@/components/Button";
import { SplitText } from "@/components/motion/SplitText";

export const Label = ({ no, children }: { no?: string; children: ReactNode }) => (
  <p className="label">{no && <><b>({no})</b> </>}{children}</p>
);

type Props = {
  no: string;
  label: string;
  /** The headline. Put the accent words in <em className="it">. */
  title: ReactNode;
  lead?: string;
  link?: { href: string; label: string };
};

export function SectionHead({ no, label, title, lead, link }: Props) {
  const heading = <SplitText className="title">{title}</SplitText>;
  return (
    <div className="head">
      <Label no={no}>{label}</Label>
      {lead ? <div className="head__body">{heading}<p className="lead">{lead}</p></div>
        : link ? <div className="head__row">{heading}<ArrowLink href={link.href}>{link.label}</ArrowLink></div>
        : heading}
    </div>
  );
}
