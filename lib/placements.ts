export type Placement = {
  name: string;
  role: string;
  /** Kept for your records; not shown on the cards */
  company: string;
  /** e.g. "4.2 LPA" or "35K / month" */
  salary?: string;
  /** Small tag on the card, e.g. "PLACED", "CONGRATS", "HIRED" */
  headline?: string;
  /** Portrait in /public, e.g. "/images/placements/vyshnav.jpg" */
  photo?: string;
  /** A finished poster image; when set it is shown as it is instead of the card */
  image?: string;
};

/** Edit this list to show your real placed students. The first 10 show, "Load more" reveals 5 at a time. */
export const placements: Placement[] = [
  { name: "Student Name", role: "Digital Marketing Executive", company: "Company Name", salary: "4.2 LPA", headline: "PLACED", photo: "/images/photos/photo-1757744705465-ea08b0ddc38a-400x400.webp" },
  { name: "Student Name", role: "SEO Analyst", company: "Company Name", salary: "3.6 LPA", headline: "CONGRATS", photo: "/images/photos/photo-1573497019940-1c28c88b4f3e-400x400.webp" },
  { name: "Student Name", role: "Performance Marketer", company: "Company Name", salary: "5 LPA", headline: "HIRED", photo: "/images/photos/photo-1507003211169-0a1dd7228f2d-400x400.webp" },
  { name: "Student Name", role: "Social Media Manager", company: "Company Name", salary: "3.8 LPA", headline: "PLACED", photo: "/images/photos/photo-1662850886700-4ec19bd30d11-400x400.webp" },
  { name: "Student Name", role: "Content Strategist", company: "Company Name", salary: "4 LPA", headline: "CONGRATS", photo: "/images/photos/photo-1560250097-0b93528c311a-400x400.webp" },
  { name: "Student Name", role: "PPC Specialist", company: "Company Name", salary: "6 LPA", headline: "HIRED", photo: "/images/photos/photo-1581065178047-8ee15951ede6-400x400.webp" },
  { name: "Student Name", role: "Digital Marketing Executive", company: "Company Name", salary: "35K / month", headline: "PLACED", photo: "/images/photos/photo-1531750026848-8ada78f641c2-400x400.webp" },
  { name: "Student Name", role: "Marketing Associate", company: "Company Name", salary: "3.2 LPA", headline: "CONGRATS", photo: "/images/photos/photo-1749700332258-775b1b6b9cd5-400x400.webp" },
  { name: "Student Name", role: "SEO Executive", company: "Company Name", salary: "3.4 LPA", headline: "HIRED", photo: "/images/photos/photo-1611181355758-089959e2cfb2-400x400.webp" },
  { name: "Student Name", role: "Ads Account Manager", company: "Company Name", salary: "5.5 LPA", headline: "PLACED", photo: "/images/photos/photo-1573496359142-b8d87734a5a2-400x400.webp" },
  { name: "Student Name", role: "Email Marketing Specialist", company: "Company Name", salary: "3.5 LPA", headline: "CONGRATS", photo: "/images/photos/photo-1500648767791-00dcc994a43e-400x400.webp" },
  { name: "Student Name", role: "Social Media Executive", company: "Company Name", salary: "3 LPA", headline: "HIRED", photo: "/images/photos/photo-1544717305-2782549b5136-400x400.webp" },
  { name: "Student Name", role: "Growth Marketer", company: "Company Name", salary: "5.2 LPA", headline: "PLACED", photo: "/images/photos/photo-1770510067230-1059f0776b3a-400x400.webp" },
  { name: "Student Name", role: "Digital Marketing Executive", company: "Company Name", salary: "3.9 LPA", headline: "CONGRATS", photo: "/images/photos/photo-1494790108377-be9c29b29330-400x400.webp" },
  { name: "Student Name", role: "Performance Analyst", company: "Company Name", salary: "4.5 LPA", headline: "HIRED", photo: "/images/photos/photo-1774437678561-c321687f6986-400x400.webp" },
];
