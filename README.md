# SMEC Academy — Digital Marketing Course Landing Page

White-theme, multi-page site for a digital marketing course (with placements and blog) and agency services, with separate course and work enquiry forms.
Plain HTML, CSS and JavaScript: no build step. Deploy anywhere (Netlify, Vercel, cPanel, GitHub Pages).

## Run it
- In VS Code: open the folder, then in the terminal run `npm run dev` and open http://localhost:5173
- Or install the "Live Server" extension, right-click `index.html` > Open with Live Server
- Or just double-click `index.html`

## Pages
| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, stats, about, who it's for, latest 5 placements, course teaser, tools, why us, reviews, services teaser, latest 3 blog posts |
| About | `about.html` | Story, mission/vision/method, gallery, certificates, reviews |
| Course | `course.html` | Quick facts, learning modes, 12-module syllabus, tools, salaries, FAQ, **course enquiry form** |
| Placements | `placements.html` | All placement posters (load more), alumni ticker, placement support, hiring partners |
| Services | `services.html` | Agency services, process, results, hire our students, **work / project enquiry form** |
| Blog | `blog.html` | All articles with category filter |
| Article | `post.html#<slug>` | One article (from `js/posts.js`) + related articles |
| Contact | `contact.html` | Call / WhatsApp / email / visit cards and **both forms in tabs** (`contact.html#work` opens the work tab) |

The header and footer are repeated in each HTML file. If you change a menu link, change it in every page.

## Edit blog posts
Open `js/posts.js`. Each post has slug, title, category, date, read time, author, icon, theme, excerpt and body (HTML).
Add a new object at the top of the list for a new article. Categories in the filter are created automatically.

## Edit your placements
Open `js/placements.js`. Each entry has name, role, company, salary, theme and headline.
To use your real poster images, put them in `assets/placements/` and set `image: "assets/placements/name.jpg"`.
The first 10 show on load; "Load more" reveals 5 at a time. The alumni ticker uses the same list.

## Videos and hiring partners (home page)
- **YouTube section** (`index.html`, section `id="videos"`): each video is a button with `data-yt="<YouTube video id>"`
  (add `data-yt-short` for a Short). Thumbnails are in `assets/images/videos/`. The player loads only when clicked.
  Videos are from the SMEC Technologies channel (https://www.youtube.com/@SMECTechnologies).
- **Hiring partners strip** (home and placements pages): logos are in `assets/images/partners/`, the same list as the
  smectechnologies.co.in "Our learners work at" strip. Add or remove `<li>` items in `.partners-strip__track`.

## Connect the forms
Edit `js/config.js`: set an endpoint per form (Formspree, Web3Forms, Google Apps Script → Google Sheet, or your API).
Data is POSTed as JSON. If an endpoint is empty, the enquiry opens WhatsApp pre-filled to `whatsappNumber`.

## Motion used
Native CSS scroll-driven animations (`animation-timeline: scroll()/view()`) with an IntersectionObserver fallback:
progress bar, hero exit, section reveals, 3D poster entrance, certificate fan-out, timeline line draw, CTA zoom.
Smooth page-to-page transitions (cross-document View Transitions) where blog cards morph into the article cover.
Plus sticky horizontal syllabus, scroll-linked word reveal, blur-in headlines, spring counters, pointer spotlight
borders, 3D tilt cards, magnetic buttons, View Transitions for form tabs. Respects reduced-motion.

## Before going live
Replace placeholders: phone, WhatsApp number, email, address, social links,
reviews, partner names, placement data and all stats/salary figures.

## Icons
All icons are [Lucide](https://lucide.dev) icons (ISC licence), inlined as SVG so they work offline and take the brand colour.
The WhatsApp button uses the WhatsApp logo from [Simple Icons](https://simpleicons.org) (CC0).
Generated blog covers (for posts without a photo) use the icons in `js/icons.js`.

## Photos
The photos are free stock photos from [Unsplash](https://unsplash.com) (Unsplash License: free for commercial use, no permission needed).
They are stored with the site in `assets/images/photos/` (WebP, one file per size used, named `<unsplash id>-<width>x<height>.webp`), so they show even offline.
The logo and favicons are in `assets/images/brand/` (SMEC Technologies logo, taken from the smectechnologies website project).
They are **placeholders**: replace them with photos of your own classroom, students, mentors and events before going live.
- Page photos (hero, page headers, gallery, mentors, reviews): the `<img>` tags in each HTML file.
- Placement poster portraits: the `photo` field in `js/placements.js`.
- Blog covers: the `image` field in `js/posts.js`.
To use your own file, put it in `assets/images/` and use a path such as `assets/images/classroom.jpg` instead of the Unsplash URL.
Unsplash photo IDs used: 1758270705518-b61b40527e76, 1758270705317-3ef6142d306f, 1524178232363-1fb2b075b655, 1758270704262-ecc82b23dc37,
1758270705067-0d7edee57af0, 1664382953481-141e97ad9825, 1601097874965-f940d4f012b5, 1758611974775-39e307bc3da9, 1522071820081-009f0129c71c,
1542744173-8e7e53415bb0, 1758691737138-7b9b1884b1db, 1551288049-bebda4e38f71, 1627556704290-2b1f5853ff78, 1505373877841-8d25f7d46678,
1758691737124-05c5bffe46f0, 1556761175-b413da4baf72, 1460925895917-afdab827c52f, 1677442136019-21780ecad995, 1724862936518-ae7fcfc052c1,
1759215524472-1b0686fdbd87 and portraits 1774437678561-c321687f6986, 1581065178047-8ee15951ede6, 1494790108377-be9c29b29330,
1770510067230-1059f0776b3a, 1757744705465-ea08b0ddc38a, 1662850886700-4ec19bd30d11, 1531750026848-8ada78f641c2, 1749700332258-775b1b6b9cd5,
1611181355758-089959e2cfb2, 1573497019940-1c28c88b4f3e, 1507003211169-0a1dd7228f2d, 1560250097-0b93528c311a, 1573496359142-b8d87734a5a2,
1500648767791-00dcc994a43e, 1544717305-2782549b5136.
