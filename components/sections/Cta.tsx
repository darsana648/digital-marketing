import type { ReactNode } from "react";
import { ButtonLink } from "@/components/Button";
import { CtaObjects } from "@/components/Objects";
import { SplitText } from "@/components/motion/SplitText";

type Action = { href: string; label: string };
type Props = { title?: ReactNode; text?: string; primary?: Action; secondary?: Action };

/** The black call to action at the end of a page. */
export const Cta = ({
  title = <>Ready to build <em className="it">your career?</em></>,
  text = "Seats are limited in every batch. Talk to a counsellor today.",
  primary = { href: "/course#enquire", label: "Course enquiry" },
  secondary = { href: "/services#enquire", label: "Work enquiry" },
}: Props) => (
  <section className="cta">
    <CtaObjects />
    <div className="container">
      <SplitText className="cta__title">{title}</SplitText>
      <div className="cta__row">
        <p>{text}</p>
        <div className="actions">
          <ButtonLink href={primary.href} look="white" size="lg" arrow>{primary.label}</ButtonLink>
          <ButtonLink href={secondary.href} look="line-white" size="lg">{secondary.label}</ButtonLink>
        </div>
      </div>
    </div>
  </section>
);
