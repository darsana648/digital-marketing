import type { IconName } from "@/components/Icon";

/** The fields shown on cards and lists (everything except the article text). */
export type PostSummary = {
  /** Unique id used in the link: /blog/<slug> */
  slug: string;
  title: string;
  /** Any text; new categories appear in the blog filter automatically */
  category: string;
  /** "YYYY-MM-DD" */
  date: string;
  /** Reading time, e.g. "5 min read" */
  read: string;
  author: string;
  /** Icon shown on the generated cover when there is no image */
  icon: IconName;
  /** Generated cover colour: violet | sky | sunset | lime | rose | ocean | gold | mint */
  theme: string;
  /** Cover photo in /public, e.g. "/images/blog/seo-2026.jpg" */
  image?: string;
  /** One or two sentences for the blog list */
  excerpt: string;
  tags?: string[];
};

export type Post = PostSummary & {
  /** The article as HTML (<h2>, <p>, <ul>, <li>, <strong>, <a> ...) */
  body: string;
};

/** Newest posts first. Add a new object at the top for a new article. */
export const posts: Post[] = [
  {
    slug: "seo-in-the-age-of-ai-search",
    image: "/images/photos/photo-1551288049-bebda4e38f71-1200x675.webp",
    title: "SEO in the age of AI search: what still works",
    category: "SEO",
    date: "2026-12-02",
    read: "6 min read",
    author: "SEO Lead",
    icon: "search",
    theme: "violet",
    excerpt: "AI answers now sit above the blue links. Here is how to keep getting found, and the old SEO habits you can safely drop.",
    body: `
      <p>Search results look different now. AI summaries answer many questions directly, and people click fewer links. That does not make SEO pointless. It changes what good SEO looks like.</p>
      <h2>1. Be the source AI quotes</h2>
      <p>AI answers are built from pages that explain a topic clearly. Pages that answer one question well, with a short direct answer near the top, are the ones that get cited.</p>
      <ul>
        <li>Put the answer in the first two sentences, then explain.</li>
        <li>Use clear headings that match the questions people ask.</li>
        <li>Add original data, examples or photos that nobody else has.</li>
      </ul>
      <h2>2. Technical basics still matter</h2>
      <p>If a page is slow, blocked or badly structured, neither Google nor AI tools will read it properly. Check Core Web Vitals, fix broken links and make sure important pages are in your sitemap.</p>
      <h2>3. Local SEO is stronger than ever</h2>
      <p>"Near me" searches are often answered with a map. A complete Google Business Profile, steady reviews and consistent address details are some of the highest-return SEO work for local businesses.</p>
      <h2>What to stop doing</h2>
      <p>Stop writing thin pages for every keyword variation, and stop buying links. Both are easy for modern systems to spot and neither helps you appear in AI answers.</p>
      <p><strong>In short:</strong> write the clearest answer on the internet for the questions your customers ask, and keep the technical foundation clean.</p>`,
  },
  {
    slug: "google-ads-mistakes-beginners-make",
    image: "/images/photos/photo-1460925895917-afdab827c52f-1200x675.webp",
    title: "7 Google Ads mistakes that waste a beginner's budget",
    category: "Ads",
    date: "2026-11-24",
    read: "5 min read",
    author: "Head of Performance Marketing",
    icon: "trending-up",
    theme: "sunset",
    excerpt: "Most new campaigns lose money in the same few ways. Fix these seven and your cost per lead drops fast.",
    body: `
      <p>Google Ads rewards careful setup. These are the mistakes we see most often when students and new clients run their first campaigns.</p>
      <h2>1. No conversion tracking</h2>
      <p>If Google does not know what a lead is, it cannot find more of them. Set up conversion tracking with Google Tag Manager before spending anything.</p>
      <h2>2. Broad match without negatives</h2>
      <p>Broad match can work, but only with a strong negative keyword list. Check the search terms report every week in the first month.</p>
      <h2>3. Sending ads to the home page</h2>
      <p>Each ad group should land on a page that matches the search. A focused landing page often halves the cost per lead.</p>
      <h2>4. Too many campaigns, too little budget</h2>
      <p>Smart bidding needs data. Start with one or two campaigns and enough budget for each to get conversions every week.</p>
      <h2>5. Ignoring location settings</h2>
      <p>Use "Presence" targeting so you only reach people who are actually in your area, not people who searched about it.</p>
      <h2>6. Weak ad copy</h2>
      <p>Put the offer, the price or the proof in the headline. Use all the assets: sitelinks, callouts and images.</p>
      <h2>7. Changing everything at once</h2>
      <p>Give each change time to show results. Make one change, wait a week, then judge it.</p>`,
  },
  {
    slug: "ai-tools-every-marketer-should-learn",
    image: "/images/photos/photo-1677442136019-21780ecad995-1200x675.webp",
    title: "10 AI tools every digital marketer should learn in 2026",
    category: "AI",
    date: "2026-11-15",
    read: "7 min read",
    author: "Analytics & Automation Mentor",
    icon: "brain",
    theme: "ocean",
    excerpt: "From research to creatives to reporting, these are the AI tools our students use every week, and what each one is best at.",
    body: `
      <p>AI will not replace marketers, but marketers who use AI well are replacing those who don't. These are the tools we teach, grouped by the job they do.</p>
      <h2>Research and writing</h2>
      <ul>
        <li><strong>ChatGPT, Claude and Gemini</strong> for research, outlines, ad copy variations and summarising reports.</li>
        <li><strong>Perplexity</strong> for quick, cited research on competitors and trends.</li>
      </ul>
      <h2>Design and video</h2>
      <ul>
        <li><strong>Canva</strong> with its AI features for social posts, resizing and brand kits.</li>
        <li><strong>CapCut</strong> for fast reel editing with auto captions.</li>
      </ul>
      <h2>SEO and analytics</h2>
      <ul>
        <li><strong>SEMrush or Ahrefs</strong> for keyword research and content gaps.</li>
        <li><strong>Looker Studio</strong> with GA4 for reports clients actually read.</li>
      </ul>
      <h2>Automation</h2>
      <ul>
        <li><strong>Zapier or Make</strong> to move leads from forms to your CRM and WhatsApp automatically.</li>
        <li><strong>HubSpot</strong> for email nurturing and lead scoring.</li>
      </ul>
      <p>The skill that matters most is not any single tool. It is knowing what good marketing looks like, so you can judge and improve what AI gives you.</p>`,
  },
  {
    slug: "how-to-get-your-first-digital-marketing-job",
    image: "/images/photos/photo-1758691737124-05c5bffe46f0-1200x675.webp",
    title: "How to get your first digital marketing job with no experience",
    category: "Career",
    date: "2026-11-05",
    read: "6 min read",
    author: "Placement Cell",
    icon: "briefcase",
    theme: "mint",
    excerpt: "Recruiters hire proof, not certificates. Here is the portfolio-first plan our placement cell uses with every batch.",
    body: `
      <p>Every year we help hundreds of freshers land their first role. The ones who get hired fastest all do the same thing: they show results, not just certificates.</p>
      <h2>Step 1: Build a small portfolio</h2>
      <p>Run real campaigns, even small ones. Grow an Instagram page, rank a blog post, or manage ads for a local shop. Screenshots of results beat any course certificate.</p>
      <h2>Step 2: Pick a focus</h2>
      <p>"I know everything" is less convincing than "I'm good at Meta Ads for local businesses". Choose one area to lead with and learn the others around it.</p>
      <h2>Step 3: Get the free certifications</h2>
      <p>Google Ads, Google Analytics, Meta Blueprint and HubSpot certifications are free or cheap and show you are serious.</p>
      <h2>Step 4: Prepare for the practical round</h2>
      <p>Many interviews include a task: audit a website, plan a campaign or write ad copy. Practise these with a mentor before the real thing.</p>
      <h2>Step 5: Apply widely, follow up politely</h2>
      <p>Agencies, startups and in-house teams all hire freshers. Apply every day, and follow up after interviews with a short thank-you note and one idea for their brand.</p>`,
  },
  {
    slug: "instagram-reels-strategy-for-small-business",
    image: "/images/photos/photo-1724862936518-ae7fcfc052c1-1200x675.webp",
    title: "A simple Instagram Reels plan for small businesses",
    category: "Social Media",
    date: "2026-10-27",
    read: "4 min read",
    author: "Social & Content Lead",
    icon: "smartphone",
    theme: "rose",
    excerpt: "You don't need to dance on camera. A weekly plan of three reel types that brings real enquiries.",
    body: `
      <p>Most small businesses post when they remember to. A simple weekly rhythm works far better, and it does not need a big team.</p>
      <h2>The three-reel week</h2>
      <ul>
        <li><strong>Monday – Teach:</strong> one quick tip your customers would find useful.</li>
        <li><strong>Wednesday – Show:</strong> behind the scenes, how a product is made or a job is done.</li>
        <li><strong>Friday – Prove:</strong> a customer review, before-and-after or result.</li>
      </ul>
      <h2>Make the first second count</h2>
      <p>Start with movement or a bold text hook. Most viewers decide to scroll away in under two seconds.</p>
      <h2>Always end with one action</h2>
      <p>"DM us 'PRICE'", "Tap the link to book" or "Save this for later". One clear action per reel.</p>
      <p>Track saves, shares and DMs rather than likes. Those are the numbers that turn into customers.</p>`,
  },
  {
    slug: "meta-ads-lead-generation-guide",
    image: "/images/photos/photo-1759215524472-1b0686fdbd87-1200x675.webp",
    title: "Meta lead ads: a step-by-step setup that gets quality leads",
    category: "Ads",
    date: "2026-10-18",
    read: "6 min read",
    author: "Head of Performance Marketing",
    icon: "target",
    theme: "sky",
    excerpt: "Cheap leads are easy. Good leads need a better form, the right audience and fast follow-up. Here's our setup.",
    body: `
      <p>Meta lead ads can deliver leads at a very low cost. The problem is quality. These settings make the difference.</p>
      <h2>1. Use "Higher intent" forms</h2>
      <p>Add a review step so people confirm their details. You get fewer leads, but far more of them answer the phone.</p>
      <h2>2. Ask one qualifying question</h2>
      <p>Budget, location or timeline. One question filters out people who were never going to buy.</p>
      <h2>3. Start broad, let the algorithm learn</h2>
      <p>With good creatives, broad targeting often beats narrow interests. Feed results back with the Conversions API.</p>
      <h2>4. Reply within five minutes</h2>
      <p>Connect the form to WhatsApp or your CRM so leads are contacted instantly. Speed is the biggest factor in conversion.</p>
      <h2>5. Refresh creatives every two to three weeks</h2>
      <p>When frequency rises and cost per lead creeps up, it is time for new images or videos.</p>`,
  },
];

export const postSummaries: PostSummary[] = posts.map((post) => {
  const { body: _body, ...summary } = post;
  void _body;
  return summary;
});

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
