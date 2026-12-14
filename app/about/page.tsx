import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Points, Stats } from "@/components/sections/Blocks";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { Label, SectionHead } from "@/components/sections/SectionHead";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "SMEC Digital Academy is a digital marketing training institute backed by a working agency. See how we teach.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        page="About"
        title={<>An academy run by <em className="it">working marketers.</em></>}
        lead="Since 2015 we have trained 4,000+ learners. Our trainers run real campaigns every day, and that is what we teach."
        actions={<ButtonLink href="/course" size="lg" arrow>Explore the course</ButtonLink>}
        image={{ src: photo("1758691737138-7b9b1884b1db", "1800x840"), alt: "SMEC team celebrating together in the office", width: 1800, height: 840 }}
      />

      <section className="section section--off section--tight">
        <div className="container">
          <Stats items={[
            { label: "Training since", value: 2015, from: 2000, plain: true },
            { label: "Students trained", value: 4000, suffix: "+" },
            { label: "Placements", value: 3000, suffix: "+" },
            { label: "Hiring partners", value: 80, suffix: "+" },
          ]} />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Label no="01">Our story</Label>
          <p className="statement reveal">We started as a small agency. Every new hire needed months of training, <span className="muted">so we built the course we wished they had taken.</span></p>
        </div>
      </section>

      <section className="section section--off">
        <div className="container">
          <SectionHead no="02" label="What we believe" title={<>How we <em className="it">teach.</em></>} />
          <Points columns={3} items={[
            { tag: "Mission", title: "Job-ready, every learner", text: "Skills that employers and clients pay for today." },
            { tag: "Vision", title: "The trusted first step", text: "The most trusted place to start a marketing career in India." },
            { tag: "Method", title: "Learn, apply, review", text: "A concept, a live brand the same week, a review with a mentor." },
          ]} />
        </div>
      </section>

      <Cta />
    </>
  );
}
