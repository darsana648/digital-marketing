"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { send } from "@/lib/browser";

type Props = Omit<ComponentProps<typeof Link>, "href">;

/** Goes to the form on this page with the course already chosen. */
export const CourseEnquiryLink = ({ course, ...link }: Props & { course: string }) => (
  <Link {...link} href="#enquire" onClick={() => send("smec:course", course)} />
);

/** Goes to the form on this page with the service already ticked. */
export const ServiceEnquiryLink = ({ service, ...link }: Props & { service: string }) => (
  <Link {...link} href="#enquire" onClick={() => send("smec:service", service)} />
);
