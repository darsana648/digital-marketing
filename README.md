# SMEC Digital Academy website

Next.js 16 (App Router), React 19, TypeScript and plain CSS. Every page is pre-built as static HTML.

## Run it
```
npm install      # first time only
npm run dev      # http://localhost:3000, updates as you edit
npm run build    # check that it builds
npm run lint     # check the code
```
Needs Node.js 20.9 or newer.

## Put it online
In Vercel: Add New > Project, import this repository, keep the settings and click Deploy.
If you use your own domain, add the environment variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://academy.example.com`)
so that sharing links, previews and the sitemap use it.
GitHub Pages can't host this version from the branch: it needs a host that runs a Next.js build.

## What to edit
| To change | Open |
|---|---|
| Phone, WhatsApp, email, address, menu links, where the forms are sent | `lib/site.ts` |
| Blog articles (newest first; each gets its own page at `/blog/<slug>`) | `lib/posts.ts` |
| Placement cards | `lib/placements.ts` |
| Course page text: modules, tools, careers, questions | `lib/courses.ts` |
| Student reviews | `components/sections/Testimonials.tsx` |
| Hiring partner logos | `components/sections/Marquees.tsx` |
| Social media links, footer | `components/layout/Footer.tsx` |
| Text of a page | `app/<page>/page.tsx` (home is `app/page.tsx`) |
| Colours, fonts, spacing | `app/globals.css` |

Images go in `public/images` and are written as `/images/...`.

## Forms
While an endpoint in `lib/site.ts` is empty, a form opens WhatsApp with the enquiry filled in. Set an endpoint
(Formspree, Web3Forms, a Google Apps Script or your own API) to receive enquiries as JSON instead.

## How it is organised
- `app/` pages, layout, 404 page, sitemap and robots.txt
- `components/layout` header with the mobile menu, footer, intro, notices
- `components/sections` blocks shared between pages
- `components/motion` scroll, pointer and counting effects; all of them respect "reduced motion"
- `components/forms`, `components/blog`, `components/placements`
- Links to the old `.html` pages are forwarded (`next.config.ts`)

## Before going live
Replace the placeholders: phone, WhatsApp number, email, address, student names and photos, reviews, all statistics
and salary figures, and the Privacy and Terms links in the footer.

## Credits
Icons: [Lucide](https://lucide.dev) (ISC) and the WhatsApp logo from [Simple Icons](https://simpleicons.org) (CC0).
Fonts: Manrope and Instrument Serif (SIL Open Font License, in `app/fonts`).
Photos: [Unsplash](https://unsplash.com) stock photos (free for commercial use), named `photo-<unsplash id>-<size>.webp`. They are
placeholders: use photos of your own classroom, students and events.
