import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { DarkSectionObjects } from "@/components/Objects";
import { ServiceEnquiryLink } from "@/components/forms/ChoiceLinks";
import { WorkForm } from "@/components/forms/WorkForm";
import { SplitText } from "@/components/motion/SplitText";
import { Points, RowBody, Stats, twoDigits } from "@/components/sections/Blocks";
import { ContactLines } from "@/components/sections/ContactLines";
import { PageHero } from "@/components/sections/PageHero";
import { Label, SectionHead } from "@/components/sections/SectionHead";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Services for Businesses | SMEC Digital" },
  description: "SEO, Google and Meta Ads, social media, websites and branding from the team that trains our students.",
  alternates: { canonical: "/services" },
};

/** `service` is the option this row ticks in the form (see WorkForm). */
const services = [
  { service: "SEO", title: "SEO & AI search", text: "Rank on Google and show up in AI answers.", image: photo("1551288049-bebda4e38f71", "840x600") },
  { service: "Google Ads", title: "Google Ads", text: "Search, Performance Max and YouTube, tuned for cost per lead.", image: photo("1460925895917-afdab827c52f", "1200x675") },
  { service: "Meta Ads", title: "Meta Ads", text: "Facebook and Instagram ads with creatives and tracking done right.", image: photo("1759215524472-1b0686fdbd87", "1200x675") },
  { service: "Social media", title: "Social media", text: "Content calendars, reels and community management.", image: photo("1724862936518-ae7fcfc052c1", "1200x675") },
  { service: "Website", title: "Websites", text: "Fast, mobile-first websites and landing pages that convert.", image: photo("1542744173-8e7e53415bb0", "640x520") },
  { service: "Branding", title: "Branding & content", text: "Logos, brand kits, copywriting and short-form video.", image: photo("1758691737124-05c5bffe46f0", "640x300") },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        page="Services"
        title={<>Marketing that brings <em className="it">leads and sales.</em></>}
        lead="The team that trains our students runs campaigns for brands every day. Tell us what you need; we send a clear plan and quote."
        actions={<>
          <ButtonLink href="#enquire" size="lg" arrow>Work enquiry</ButtonLink>
          <ButtonLink href="#process" look="line" size="lg">How we work</ButtonLink>
        </>}
        image={{ src: photo("1542744173-8e7e53415bb0", "1280x1040"), alt: "Marketing team planning a campaign", width: 1280, height: 1040 }}
      />

      <section className="section">
        <div className="container">
          <SectionHead no="01" label="What we do" title={<>Everything you need <em className="it">to grow online.</em></>} />
          <div className="rows">
            {services.map(({ service, title, text, image }, n) => (
              <ServiceEnquiryLink key={service} service={service} className="row reveal" data-img={image}>
                <RowBody no={twoDigits(n)} title={title} text={text} go="Enquire" />
              </ServiceEnquiryLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--off" id="process">
        <div className="container">
          <SectionHead no="02" label="Process" title={<>From enquiry to results <em className="it">in four steps.</em></>} />
          <Points items={[
            { title: "Discovery call", text: "Your business, goals and budget." },
            { title: "Proposal", text: "A clear plan, timeline and fixed quote." },
            { title: "Launch", text: "Setup, tracking and first campaigns." },
            { title: "Report & grow", text: "Monthly reports, steady optimisation." },
          ]} />
        </div>
      </section>

      <section className="section section--dark">
        <DarkSectionObjects />
        <div className="container">
          <SectionHead no="03" label="Results" title={<>Numbers our clients <em className="it">care about.</em></>} />
          <Stats items={[
            { label: "Brands served", value: 120, suffix: "+" },
            { label: "Average return on ad spend", value: 3.4, decimals: 1, suffix: "x" },
            { label: "Lower cost per lead", value: 48, suffix: "%" },
            { label: "Client retention", value: 92, suffix: "%" },
          ]} />
          <p className="muted small" style={{ marginTop: "2rem" }}>Replace with your own verified results before publishing.</p>
        </div>
      </section>

      <section className="section section--off" id="enquire">
        <div className="container enquire">
          <div className="enquire__intro">
            <Label no="04">Work enquiry</Label>
            <SplitText className="title">Tell us about <em className="it">your project.</em></SplitText>
            <p className="muted">We reply with a proposal within one working day.</p>
            <ContactLines />
          </div>
          <div className="form-card"><h3 className="form-card__title">Work / project enquiry</h3><WorkForm /></div>
        </div>
      </section>
    </>
  );
}
