import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { EnquiryTabs } from "@/components/forms/EnquiryTabs";
import { SplitText } from "@/components/motion/SplitText";
import { PageHero } from "@/components/sections/PageHero";
import { Label } from "@/components/sections/SectionHead";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Course & Work Enquiry",
  description: "Contact SMEC Digital Academy by phone, WhatsApp or email, or send a course or work enquiry.",
  alternates: { canonical: "/contact" },
};

const ways = [
  { kind: "Call", title: site.phone.label, note: "Mon – Sat, 9:30 am – 6:30 pm", href: site.phone.href },
  { kind: "WhatsApp", title: "Chat with a counsellor", note: "Usually replies in minutes", href: whatsappUrl, newTab: true },
  { kind: "Email", title: site.email, note: "Replies within one working day", href: `mailto:${site.email}` },
  { kind: "Visit", title: site.address, note: "Get directions ↗", href: site.mapUrl, newTab: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        page="Contact"
        title={<>Let&apos;s <em className="it">talk.</em></>}
        lead="Ask about the course, or tell us about marketing work you need done. We reply within one working day."
        actions={<>
          <ButtonLink href="#enquire" size="lg" arrow>Send an enquiry</ButtonLink>
          <ButtonLink href={whatsappUrl} look="line" size="lg" target="_blank" rel="noopener">WhatsApp</ButtonLink>
        </>}
      >
        <div className="contact-grid" style={{ marginTop: "clamp(3rem,6vw,4.5rem)" }}>
          {ways.map(({ kind, title, note, href, newTab }) => (
            <a key={kind} className="contact-item reveal" href={href} {...(newTab && { target: "_blank", rel: "noopener" })}><small>{kind}</small><b>{title}</b><span>{note}</span></a>
          ))}
        </div>
      </PageHero>

      <section className="section section--off" id="enquire">
        <div className="container enquire">
          <div className="enquire__intro">
            <Label no="01">Enquiry</Label>
            <SplitText className="title">Start a career, <em className="it">or grow a business.</em></SplitText>
            <p className="muted">Course enquiry for learners. Work enquiry for businesses and recruiters.</p>
          </div>
          <div className="form-card"><EnquiryTabs /></div>
        </div>
      </section>
    </>
  );
}
