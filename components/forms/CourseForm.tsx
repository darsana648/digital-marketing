"use client";

import { useEffect, useState } from "react";
import { listen } from "@/lib/browser";
import { courseNames } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";
import { Consent, Field, FieldRow, PhoneField, Select, TextArea } from "./fields";

const courses = [
  { value: courseNames.fullstack, label: "Fullstack with Agentic AI (7 months)" },
  { value: courseNames.performance, label: "Performance Marketing (2 months)" },
  { value: courseNames.unsure, label: "Not sure yet" },
];

export function CourseForm({ hidden }: { hidden?: boolean }) {
  const [course, setCourse] = useState<string>(courseNames.fullstack);
  useEffect(() => listen("smec:course", setCourse), []); // "Enquire" on a course card chooses that course

  return (
    <EnquiryForm kind="course" hidden={hidden} submitLabel="Get course details" thanks="Thanks! A counsellor will contact you shortly." onSent={() => setCourse(courseNames.fullstack)}>
      <Field name="name" label="Full name" required autoComplete="name" />
      <FieldRow>
        <PhoneField />
        <Field name="email" label="Email" type="email" required autoComplete="email" />
      </FieldRow>
      <FieldRow>
        <Select name="profile" label="I am a" options={["Student", "Recent graduate", "Working professional", "Career gap / switcher", "Business owner", "Freelancer / homemaker"]} />
        <Select name="mode" label="Preferred mode" options={["Offline", "Hybrid", "Not sure yet"]} />
      </FieldRow>
      <fieldset className="chips">
        <legend>Interested in</legend>
        {courses.map(({ value, label }) => (
          <label key={value}><input type="radio" name="course" value={value} checked={course === value} onChange={() => setCourse(value)} /><span>{label}</span></label>
        ))}
      </fieldset>
      <TextArea name="message" label="Questions (optional)" rows={2} />
      <Consent />
    </EnquiryForm>
  );
}
