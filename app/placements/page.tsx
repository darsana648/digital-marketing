import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { PlacementGrid } from "@/components/placements/PlacementGrid";
import { Points, Stats } from "@/components/sections/Blocks";
import { Cta } from "@/components/sections/Cta";
import { Partners } from "@/components/sections/Marquees";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";

export const metadata: Metadata = {
  title: "Placements — Our Placed Students",
  description: "See the latest placements of SMEC Digital Academy learners and how our placement cell supports you until you are hired.",
  alternates: { canonical: "/placements" },
};

export default function PlacementsPage() {
  return (
    <>
      <PageHero
        page="Placements"
        title={<>Real students, <em className="it">real offer letters.</em></>}
        lead="3,000+ learners placed in agencies, brands and startups. Here are some of the latest."
        actions={<ButtonLink href="/course#enquire" size="lg" arrow>Start your journey</ButtonLink>}
        simpleShapes
      />

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Stats items={[
            { label: "Placement rate", value: 95, suffix: "%" },
            { label: "Highest fresher package", value: 6, suffix: " LPA" },
            { label: "Hiring partners", value: 80, suffix: "+" },
            { label: "Learners placed", value: 3000, suffix: "+" },
          ]} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead no="01" label="Latest" title={<>Our latest <em className="it">placements.</em></>} />
          <PlacementGrid />
        </div>
        <div className="container" style={{ marginTop: "clamp(4rem,8vw,6rem)" }}><Partners /></div>
      </section>

      <section className="section section--off">
        <div className="container">
          <SectionHead no="02" label="Support" title={<>We stay with you <em className="it">until you&apos;re hired.</em></>} />
          <Points items={[
            { title: "Resume & portfolio", text: "A CV and portfolio that show real results." },
            { title: "Mock interviews", text: "Technical and HR rounds with mentors." },
            { title: "Referrals", text: "Direct referrals to 80+ hiring partners." },
            { title: "Offer & beyond", text: "Negotiation tips and lifetime job alerts." },
          ]} />
        </div>
      </section>

      <Cta title={<>Your poster <em className="it">could be next.</em></>} text="Join the next batch and start building your portfolio from week one." />
    </>
  );
}
