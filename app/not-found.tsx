import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      page="Not found"
      title={<>This page <em className="it">isn&apos;t here.</em></>}
      lead="It may have moved, or the link may be wrong."
      actions={<>
        <ButtonLink href="/" size="lg" arrow>Go to the home page</ButtonLink>
        <ButtonLink href="/blog" look="line" size="lg">See all articles</ButtonLink>
      </>}
    />
  );
}
