import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLink, ButtonLink } from "@/components/Button";
import { HomeHeroObjects, MetalObject } from "@/components/Objects";
import { PostCard } from "@/components/blog/PostCard";
import { GrowFigure } from "@/components/motion/GrowFigure";
import { RevealStatement } from "@/components/motion/RevealStatement";
import { SplitText } from "@/components/motion/SplitText";
import { PlacementWall } from "@/components/placements/PlacementWall";
import { Points, RowLink, Stats } from "@/components/sections/Blocks";
import { Cta } from "@/components/sections/Cta";
import { Partners } from "@/components/sections/Marquees";
import { Label, SectionHead } from "@/components/sections/SectionHead";
import { Testimonials } from "@/components/sections/Testimonials";
import { postSummaries } from "@/lib/posts";
import { courseNames, photo } from "@/lib/site";

export const metadata: Metadata = {
  description: "Fullstack Digital Marketing with Agentic AI (7 months) and Performance Marketing Mastery (2 months). Live projects, 100+ tools and placement support. Offline / Hybrid.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <HomeHeroObjects />
        <div className="container">
          <p className="kicker"><span className="dot" /> Admissions open — new batch starting soon</p>
          <SplitText as="h1" className="display">
            Become a job-ready{" "}
            <span className="pill-img" aria-hidden="true"><Image src={photo("1758270705317-3ef6142d306f", "600x400")} alt="" width={600} height={400} sizes="200px" preload /></span>
            {" "}digital marketer <em className="it">with AI.</em>
          </SplitText>
          <div className="hero__grid">
            <div className="hero__intro">
              <p className="lead">UI/UX, SEO, paid ads, AI tools, design and video in one 7-month course. Or master Meta and Google Ads in just 2 months.</p>
              <div className="actions">
                <ButtonLink href="/course#enquire" size="lg" arrow>Get course details</ButtonLink>
                <ButtonLink href="/placements" look="line" size="lg">See placements</ButtonLink>
              </div>
            </div>
            <div className="hero__photo">
              <GrowFigure className="img-reveal">
                <Image src={photo("1627556704290-2b1f5853ff78", "1280x808")} alt="Graduates in black gowns throwing their caps in the air" width={1280} height={808} sizes="(max-width: 860px) 100vw, (max-width: 1900px) 58vw, 1050px" preload fetchPriority="high" />
              </GrowFigure>
              <a href="#academy" className="spin-badge" aria-label="Scroll to learn more">
                <svg viewBox="0 0 132 132" aria-hidden="true">
                  <defs><path id="circ" d="M66,66 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" /></defs>
                  <text><textPath href="#circ">Learn · Practise · Get hired · </textPath></text>
                </svg>
                <b>↓</b>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: "1.5rem" }}>
        <div className="container">
          <Stats items={[
            { label: "Training since", value: 2015, from: 2000, plain: true },
            { label: "Students trained", value: 4000, suffix: "+" },
            { label: "Placements", value: 3000, suffix: "+" },
            { label: "Google rating", value: 4.9, decimals: 1 },
          ]} />
        </div>
      </section>

      <section className="section section--off section--obj" id="academy">
        <MetalObject />
        <div className="container split">
          <Label no="01">The academy</Label>
          <div className="head__body">
            <RevealStatement text="A digital marketing academy backed by a working agency. You learn what employers and clients pay for today." />
            <ArrowLink href="/about">About the academy</ArrowLink>
          </div>
        </div>
        <div className="container" style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
          <Points items={[
            { title: "Agency-backed", text: "Real brands, not dummy projects." },
            { title: "Small batches", text: "Personal attention from mentors." },
            { title: "Placement cell", text: "Interview prep, referrals, job alerts." },
            { title: "Certified", text: "MSME registered, ISO 9001:2015." },
          ]} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead no="02" label="The courses" title={<>Two courses. <em className="it">Pick your depth.</em></>} link={{ href: "/course", label: "Compare courses" }} />
          <div className="rows">
            <RowLink no="7 mo" title={courseNames.fullstack} text="7 modules, 28 sessions, 150+ practicals and 100+ tools. Offline / Hybrid." href="/course#curriculum" go="Syllabus" image={photo("1758270705067-0d7edee57af0", "640x340")} />
            <RowLink no="2 mo" title={courseNames.performance} text="Meta Ads and Google Ads: 8 weeks, 80 guided hours and a campaign project." href="/course#performance" go="Syllabus" image={photo("1601097874965-f940d4f012b5", "640x340")} />
            <RowLink no="95%" title="Placement rate" text="Resume, mock interviews and referrals until you are hired." href="/placements" go="Placements" image={photo("1758691737138-7b9b1884b1db", "640x520")} />
          </div>
        </div>
      </section>

      <section className="section section--off">
        <div className="container">
          <SectionHead no="03" label="Placements" title={<>Beginners in. <em className="it">Offer letters out.</em></>} link={{ href: "/placements", label: "All placements" }} />
        </div>
        <div className="container"><PlacementWall /></div>
        <div className="container" style={{ marginTop: "clamp(3rem,6vw,4.5rem)" }}><Partners /></div>
      </section>

      <Testimonials no="04" />

      <section className="section section--off">
        <div className="container">
          <SectionHead no="05" label="Journal" title={<>Learn something <em className="it">today.</em></>} link={{ href: "/blog", label: "All articles" }} />
          <div className="post-grid">{postSummaries.slice(0, 3).map((post) => <PostCard key={post.slug} post={post} morph />)}</div>
        </div>
      </section>

      <Cta />
    </>
  );
}
