import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Cta } from "@/components/sections/Cta";
import { postSummaries } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — Digital Marketing Tips, SEO, Ads & AI",
  description: "Practical digital marketing guides on SEO, Google and Meta ads, social media, AI and marketing careers.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <BlogExplorer posts={postSummaries} />
      <Cta
        title={<>Turn reading into <em className="it">a career.</em></>}
        text="Our course takes you from these articles to running real campaigns, with mentors and placement support."
        primary={{ href: "/course", label: "Explore the course" }}
        secondary={{ href: "/course#enquire", label: "Course enquiry" }}
      />
    </>
  );
}
