import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeroObjects } from "@/components/Objects";
import { SplitText } from "@/components/motion/SplitText";

type Props = {
  page: string;
  title: ReactNode;
  lead: string;
  /** Buttons next to the lead text */
  actions: ReactNode;
  image?: { src: string; alt: string; width: number; height: number };
  simpleShapes?: boolean;
  /** Extra content under the headline */
  children?: ReactNode;
};

export const PageHero = ({ page, title, lead, actions, image, simpleShapes, children }: Props) => (
  <section className="phero">
    <PageHeroObjects simple={simpleShapes} />
    <div className="container">
      <Breadcrumb page={page} />
      <SplitText as="h1" className="display">{title}</SplitText>
      <div className="phero__grid"><p className="lead">{lead}</p><div className="actions">{actions}</div></div>
      {children}
    </div>
    {image && (
      <figure className="container phero__media mono img-reveal">
        <Image {...image} alt={image.alt} sizes="(max-width: 1100px) 100vw, (max-width: 1900px) 1100px, 1800px" preload />
      </figure>
    )}
  </section>
);

export const Breadcrumb = ({ page }: { page: string }) => (
  <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">{page}</span></nav>
);
