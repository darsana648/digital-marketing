"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Arrow } from "@/components/Button";
import { send } from "@/lib/browser";
import { sendEnquiry, type EnquiryKind } from "@/lib/enquiry";
import { InvalidFields } from "./fields";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type Props = {
  kind: EnquiryKind;
  submitLabel: string;
  thanks: string;
  hidden?: boolean;
  /** Called after a successful send, to clear choices kept in state */
  onSent: () => void;
  children: ReactNode;
};

/** Checks, sends and reports; CourseForm and WorkForm provide the fields. */
export function EnquiryForm({ kind, submitLabel, thanks, hidden, onSent, children }: Props) {
  const [invalid, setInvalid] = useState<ReadonlySet<string>>(new Set());
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const wrong = ([...form.elements] as Control[]).filter((el) => el.name && !el.checkValidity());
    setInvalid(new Set(wrong.map((el) => el.name)));
    if (wrong.length) {
      wrong[0].focus();
      setStatus({ ok: false, text: "Please fill in the highlighted fields." });
      return;
    }
    setStatus(null);
    setSending(true);
    try {
      await sendEnquiry(kind, form);
      form.reset();
      onSent();
      setStatus({ ok: true, text: thanks });
      send("smec:toast", "✓ Enquiry sent");
    } catch (error) {
      console.error(error);
      setStatus({ ok: false, text: "Something went wrong. Please try again or reach us on WhatsApp." });
    } finally {
      setSending(false);
    }
  };

  // a field stops being highlighted as soon as it is changed
  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const { name } = e.target as Control;
    if (invalid.has(name)) setInvalid(new Set([...invalid].filter((n) => n !== name)));
  };

  return (
    <form className="form" noValidate hidden={hidden} onSubmit={onSubmit} onInput={onInput}>
      <InvalidFields value={invalid}>{children}</InvalidFields>
      <button type="submit" className={`btn btn--primary btn--block${sending ? " is-loading" : ""}`} disabled={sending}>{submitLabel} <Arrow /></button>
      <p className={`form__status${status ? (status.ok ? " ok" : " err") : ""}`} role="status" aria-live="polite">{status?.text}</p>
    </form>
  );
}
