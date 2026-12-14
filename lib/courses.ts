import { courseNames } from "./site";

/* All the text of the course page, taken from the two course brochures. */

/** The two cards at the top. `syllabus` is the section the button jumps to. */
export const courses = [
  {
    name: courseNames.fullstack,
    tag: "Complete programme",
    text: "UI/UX, SEO, paid media, AI tools, design and video, built to get you hired or freelancing.",
    facts: [
      ["Duration", "7 months"],
      ["Mode", "Offline / Hybrid"],
      ["Structure", "7 modules, 28 sessions"],
      ["Practice", "150+ practicals, 100+ tools"],
    ],
    syllabus: "#curriculum",
  },
  {
    name: courseNames.performance,
    tag: "Professional course",
    text: "Plan, launch, track and optimize paid campaigns on Meta and Google.",
    facts: [
      ["Duration", "2 months, 8 weeks"],
      ["Schedule", "2 hours a day, 5 days a week"],
      ["Structure", "2 modules, 80 guided hours"],
      ["Outcome", "Campaign project and report"],
    ],
    syllabus: "#performance",
  },
];

export const fullstackModules = [
  {
    when: "Month 1 · Sessions 1 to 4",
    title: "Foundations, UI/UX & website",
    topics: [
      "Introduction to digital marketing & the AI landscape",
      "UI/UX design for websites & landing pages",
      "WordPress website development",
      "Audience, website planning, leads & search engine basics",
    ],
  },
  {
    when: "Month 2 · Sessions 5 to 8",
    title: "Search engine optimization",
    topics: [
      "Keyword research & strategy",
      "On-page SEO",
      "Off-page SEO & link building",
      "Local SEO, technical SEO & site audits",
    ],
  },
  {
    when: "Month 3 · Sessions 9 to 12",
    title: "AI, automation & analytics",
    topics: [
      "ChatGPT, Gemini & prompt engineering",
      "Chatbots & marketing automation",
      "GA4, Search Console & Tag Manager",
      "AEO, GEO & schema markup for AI search",
    ],
  },
  {
    when: "Months 4 to 5 · Sessions 13 to 18",
    title: "Graphic design & video",
    topics: [
      "Design foundations, Canva & AI-assisted design",
      "Adobe Photoshop: retouching, compositing & ad creatives",
      "Adobe Illustrator: vectors, logos & brand identity",
      "Video production foundations & Premiere Pro I",
      "Premiere Pro II: grading, audio & motion titles",
      "Video SEO, AI-assisted editing & portfolio showreel",
    ],
  },
  {
    when: "Months 5 to 6 · Sessions 19 to 22",
    title: "Paid advertising",
    topics: [
      "Google Ads & YouTube video ads",
      "Advanced PPC, ad copy & A/B testing",
      "Email marketing, Gmail Ads & WhatsApp AI automation",
      "LinkedIn, Pinterest, Spotify & Snapchat advertising",
    ],
  },
  {
    when: "Months 6 to 7 · Sessions 23 to 25",
    title: "Social, content & growth",
    topics: [
      "Social media marketing, analytics & crisis management",
      "Content marketing & advanced copywriting (AIDA)",
      "Growth hacking, automation, affiliate & industry trends",
    ],
  },
  {
    when: "Month 7 · Sessions 26 to 28",
    title: "Business & career",
    topics: [
      "Shopify & e-commerce development",
      "Pricing, proposals & client relationship management",
      "Capstone, resume, portfolio & free certifications",
    ],
  },
];

export const tools = [
  "Figma",
  "WordPress",
  "Elementor",
  "Google Ads",
  "Meta Ads Manager",
  "GA4",
  "Tag Manager",
  "SEMrush",
  "Ahrefs",
  "Screaming Frog",
  "ChatGPT",
  "Gemini",
  "Photoshop",
  "Illustrator",
  "Premiere Pro",
  "Canva",
  "CapCut",
  "Mailchimp",
  "Zapier",
  "Wati",
  "Shopify",
];

export const differences = [
  { title: "AI in every phase", text: "ChatGPT, Gemini and Copilot used inside SEO, ads, design and video." },
  { title: "UI/UX before web", text: "Research, wireframe and prototype in Figma, then build it in WordPress." },
  { title: "Design & video training", text: "Six sessions on Photoshop, Illustrator and Premiere Pro, with free AI tools." },
  { title: "AEO / GEO ready", text: "Optimize for ChatGPT, Gemini and Perplexity alongside Google SEO." },
  { title: "Business track", text: "Pricing, proposals, client handling, resume and portfolio." },
  { title: "Free certifications", text: "Google Digital Garage, HubSpot Academy, Meta Blueprint and SEMrush Academy." },
];

export const whoShouldJoin = [
  { title: "Freshers & students", text: "Build a career in digital marketing or design." },
  { title: "Marketing professionals", text: "Upgrade to AI-driven workflows." },
  { title: "Business owners", text: "Run your own campaigns and content." },
  { title: "Freelancers", text: "Gain a portfolio-ready skill set clients pay for." },
];

export const performanceModules = [
  {
    when: "Weeks 1 to 4",
    title: "Social media & Meta advertising",
    topics: [
      "Strategy, audience research and content planning",
      "Meta Business Suite and Ads Manager",
      "Campaign structure, budgets, bidding and placements",
      "Custom audiences, lookalikes and retargeting",
      "Reels ads and click-to-WhatsApp campaigns",
      "Creatives, copywriting and landing pages",
      "Meta Pixel and Conversions API fundamentals",
      "Practical: plan and build a Meta Ads campaign",
    ],
  },
  {
    when: "Weeks 5 to 8",
    title: "Google Ads, analytics & optimization",
    topics: [
      "Account setup, campaigns, ad groups and keywords",
      "Keyword research, match types and negative keywords",
      "Search, Display, Video, Demand Gen and Performance Max",
      "Bidding strategies and conversion goals",
      "GA4, Tag Manager and conversion tracking",
      "Enhanced conversions, UTMs and attribution",
      "Practical: build a Google Ads campaign",
      "Final project: analysis, report and optimization plan",
    ],
  },
];

export const assessment = [
  ["30%", "Social media strategy and Meta Ads"],
  ["30%", "Google Ads campaign practical"],
  ["20%", "Analytics and conversion tracking"],
  ["20%", "Final project and presentation"],
];

export const careers = [
  { title: "Performance Marketing Executive", text: "Plans and manages paid campaigns against leads, sales and acquisition goals." },
  { title: "Google Ads / PPC Specialist", text: "Manages search advertising, keyword research, bidding and conversion performance." },
  { title: "Meta Ads Specialist", text: "Creates and optimizes Facebook and Instagram campaigns for leads and sales." },
  { title: "Paid Media Analyst", text: "Analyzes advertising data and recommends improvements." },
  { title: "Growth Marketing Executive", text: "Uses acquisition strategies, experiments and funnel optimization." },
  { title: "Freelance Performance Marketer", text: "Campaign setup, management, optimization and reporting for clients." },
];

export const questions = [
  [
    "Which course should I choose?",
    "Choose Fullstack Digital Marketing with Agentic AI for the complete skill set, from websites and SEO to design, video, ads and business. Choose Performance Marketing Mastery if you want to focus on paid campaigns on Meta and Google in two months.",
  ],
  [
    "Do I need any prior experience?",
    "No. The Fullstack course starts with digital marketing basics, and Performance Marketing Mastery starts with the foundations of paid social and search.",
  ],
  [
    "Is there an internship?",
    "The Fullstack course includes live projects, a capstone campaign and an internship track.",
  ],
  [
    "Do you provide placement support?",
    "Yes. The final month of the Fullstack course covers your portfolio, resume, interviews and freelance profiles. Performance Marketing Mastery includes interview preparation. Completing a course does not guarantee employment.",
  ],
  [
    "Which certifications are included?",
    "The Fullstack course includes free certification tracks from Google Digital Garage, HubSpot Academy, Meta Blueprint and SEMrush Academy, completed in month 7 at no extra cost.",
  ],
  [
    "Will AI replace digital marketers?",
    "AI changes how marketers work, which is why ChatGPT, Gemini and Copilot are used inside every phase of the Fullstack course.",
  ],
];
