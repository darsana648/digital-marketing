"use client";

import { useEffect, useState } from "react";
import { listen } from "@/lib/browser";
import { EnquiryForm } from "./EnquiryForm";
import { Consent, Field, FieldRow, PhoneField, Select, TextArea } from "./fields";

const services = ["SEO", "Google Ads", "Meta Ads", "Social media", "Website", "Branding", "Content & video", "Hire our students"];

export function WorkForm({ hidden }: { hidden?: boolean }) {
  const [chosen, setChosen] = useState<string[]>([]);
  // "Enquire" on a service ticks that service
  useEffect(() => listen("smec:service", (name) => setChosen((list) => (list.includes(name) ? list : [...list, name]))), []);

  return (
    <EnquiryForm kind="project" hidden={hidden} submitLabel="Send work enquiry" thanks="Thanks! We'll send you a proposal within one working day." onSent={() => setChosen([])}>
      <FieldRow>
        <Field name="name" label="Your name" required autoComplete="name" />
        <Field name="company" label="Company / brand" required autoComplete="organization" />
      </FieldRow>
      <FieldRow>
        <PhoneField />
        <Field name="email" label="Work email" type="email" required autoComplete="email" />
      </FieldRow>
      <Field name="website" label="Website (optional)" type="url" />
      <fieldset className="chips chips--multi">
        <legend>Work needed</legend>
        {services.map((name) => (
          <label key={name}>
            <input type="checkbox" name="services" value={name} checked={chosen.includes(name)} onChange={(e) => setChosen(e.target.checked ? [...chosen, name] : chosen.filter((n) => n !== name))} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <FieldRow>
        <Select name="budget" label="Monthly budget" options={["Under ₹25,000 / month", "₹25,000 – ₹75,000 / month", "₹75,000 – ₹2,00,000 / month", "Above ₹2,00,000 / month", "Not sure yet"]} />
        <Select name="timeline" label="When do you want to start?" options={["As soon as possible", "Within a month", "In 1 – 3 months", "Just exploring"]} />
      </FieldRow>
      <TextArea name="message" label="Tell us about the work" rows={3} required />
      <Consent />
    </EnquiryForm>
  );
}
