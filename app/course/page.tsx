import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { SectionObjects } from "@/components/Objects";
import { CourseEnquiryLink } from "@/components/forms/ChoiceLinks";
import { CourseForm } from "@/components/forms/CourseForm";
import { SplitText } from "@/components/motion/SplitText";
import { Accordion, Points, RowBody, Stats, TickList, twoDigits } from "@/components/sections/Blocks";
import { ContactLines } from "@/components/sections/ContactLines";
import { WordMarquee } from "@/components/sections/Marquees";
import { PageHero } from "@/components/sections/PageHero";
import { Label, SectionHead } from "@/components/sections/SectionHead";
import { assessment, careers, courses, differences, fullstackModules, performanceModules, questions, tools, whoShouldJoin } from "@/lib/courses";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Digital Marketing Courses with AI — Syllabus & Enquiry",
  description: "Two digital marketing courses from SMEC Technologies: Fullstack Digital Marketing with Agentic AI (7 months) and Performance Marketing Mastery (2 months).",
  alternates: { canonical: "/course" },
};

export default function CoursePage() {
  return (
    <>
      <PageHero
        page="Course"
        title={<>Digital marketing courses <em className="it">with AI.</em></>}
        lead="Become a full-stack marketer in seven months, or master Meta and Google Ads in two. Live projects, real tools and mentors who run campaigns."
        actions={<>
          <ButtonLink href="#enquire" size="lg" arrow>Course enquiry</ButtonLink>
          <ButtonLink href="#courses" look="line" size="lg">Compare courses</ButtonLink>
        </>}
        image={{ src: photo("1758270704262-ecc82b23dc37", "1280x1040"), alt: "Trainer teaching students in a classroom", width: 1280, height: 1040 }}
      />

      <section className="section section--off section--tight" id="courses">
        <div className="container">
          <SectionHead no="01" label="Our courses" title={<>Two courses. <em className="it">Pick your depth.</em></>} />
          <div className="courses">
            {courses.map(({ name, tag, text, facts, syllabus }) => (
              <article className="course reveal" key={name}>
                <p className="course__tag">{tag}</p>
                <h3>{name}</h3>
                <p>{text}</p>
                <dl>{facts.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
                <div className="actions">
                  <ButtonLink href={syllabus} arrow>See the syllabus</ButtonLink>
                  <CourseEnquiryLink course={name} className="btn btn--line">Enquire</CourseEnquiryLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="curriculum">
        <div className="container">
          <SectionHead no="02" label="Fullstack course" title={<>Fullstack Digital Marketing <em className="it">with Agentic AI.</em></>} lead="Seven modules, each building on the one before it." />
          <Stats
            style={{ marginBottom: "clamp(2.5rem,5vw,4rem)" }}
            items={[{ label: "Months", text: "7" }, { label: "Sessions", text: "28" }, { label: "Practicals", text: "150+" }, { label: "Tools", text: "100+" }]}
          />
          <Accordion items={fullstackModules.map(({ when, title, topics }, n) => ({
            title: <span className="mod"><small>Module {n + 1} · {when}</small>{title}</span>,
            body: <TickList items={topics} />,
            open: n === 0,
          }))} />
        </div>
      </section>

      <WordMarquee label="Tools you will use" words={tools} />

      <section className="section section--off">
        <div className="container">
          <SectionHead no="03" label="What makes it different" title={<>AI-native, <em className="it">not AI-bolted-on.</em></>} />
          <Points columns={3} items={differences} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead no="04" label="Who should join" title={<>Made for people <em className="it">ready to start.</em></>} />
          <Points items={whoShouldJoin} />
        </div>
      </section>

      <section className="section section--off section--obj" id="performance">
        <SectionObjects />
        <div className="container">
          <SectionHead no="05" label="Performance course" title={<>Performance Marketing <em className="it">Mastery.</em></>} lead="Advertising measured by leads, sales and revenue. Theory and practical work on Meta Ads and Google Ads." />
          <Stats items={[{ label: "Months", text: "2" }, { label: "Weeks", text: "8" }, { label: "Guided hours", text: "80" }, { label: "Modules", text: "2" }]} />
          <div className="pm">
            {performanceModules.map(({ when, title, topics }, n) => (
              <article className="pm__mod reveal" key={title}><small>Module {n + 1} · {when}</small><h3>{title}</h3><TickList items={topics} /></article>
            ))}
          </div>
          <div className="assess reveal">
            <Label>How you are assessed</Label>
            <ul>{assessment.map(([share, what]) => <li key={what}><b>{share}</b><span>{what}</span></li>)}</ul>
          </div>
          <p className="muted small" style={{ marginTop: "1.5rem" }}>Live campaign execution depends on access to advertising accounts and an appropriate budget.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead no="06" label="Careers" title={<>Roles in <em className="it">performance marketing.</em></>} />
          <div className="rows">
            {careers.map((role, n) => <div className="row row--hover reveal" key={role.title}><RowBody no={twoDigits(n)} {...role} /></div>)}
          </div>
        </div>
      </section>

      <section className="section section--off" id="faq">
        <div className="container split">
          <Label no="07">Questions</Label>
          <Accordion items={questions.map(([question, answer]) => ({ title: question, body: <p>{answer}</p> }))} />
        </div>
      </section>

      <section className="section" id="enquire">
        <div className="container enquire">
          <div className="enquire__intro">
            <Label no="08">Course enquiry</Label>
            <SplitText className="title">Get the syllabus and <em className="it">next batch date.</em></SplitText>
            <p className="muted">A counsellor will call you within one working day.</p>
            <ContactLines />
          </div>
          <div className="form-card"><h3 className="form-card__title">Course enquiry</h3><CourseForm /></div>
        </div>
      </section>
    </>
  );
}
