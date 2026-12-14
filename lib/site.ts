/** Contact details, links and form settings. Change them here and the whole site updates. */
export const site = {
  name: "SMEC Digital Academy",
  phone: { label: "+91 00000 00000", href: "tel:+910000000000" },
  /** Digits only, with country code */
  whatsappNumber: "910000000000",
  email: "hello@example.com",
  address: "Your address, City",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Your+address+City",

  /**
   * Where the enquiry forms send their data (JSON POST): Formspree, Web3Forms
   * (add the accessKey), a Google Apps Script URL or your own API.
   * While an endpoint is empty, the form opens WhatsApp with the enquiry filled in.
   */
  forms: {
    course: { endpoint: "", accessKey: "" },
    project: { endpoint: "", accessKey: "" },
  },
};

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}`;

/** The public address, used for sharing previews and the sitemap. Vercel fills it in; set NEXT_PUBLIC_SITE_URL for your own domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/course", label: "Course" },
  { href: "/placements", label: "Placements" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const courseNames = {
  fullstack: "Fullstack Digital Marketing with Agentic AI",
  performance: "Performance Marketing Mastery",
  unsure: "Not sure yet",
} as const;

/** "/images/photos/<id>-<size>.webp" */
export const photo = (id: string, size: string) => `/images/photos/photo-${id}-${size}.webp`;
