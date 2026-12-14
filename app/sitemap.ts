import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { navLinks, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navLinks.map(({ href }) => ({ url: new URL(href, siteUrl).href })),
    ...posts.map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}`, lastModified: date })),
  ];
}
