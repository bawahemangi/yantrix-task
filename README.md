# Yantrix Technologies — EdTech Web Platform

A modern, responsive React + Vite frontend for **Yantrix Technologies**, featuring a complete GUVI-inspired homepage and 7 data-driven **Course Detail Pages** (`/courses/:slug`) with custom inline-SVG/CSS graphics.

---

## Tech Stack
- **React 18** + **React Router DOM** (`react-router-dom`) + **Vite 5**
- **Plain CSS** with custom design tokens (`src/styles/tokens.css`, `global.css`, `course.css`, `responsive.css`)
- **lucide-react** for accessible iconography
- **Google Fonts**: Plus Jakarta Sans (headings) & Inter (body)

---

## Routes
- `/` — Main Yantrix landing page (`HomePage`)
- `/courses/data-science-with-ai-ml` — Data Science with AI & Machine Learning
- `/courses/data-analytics-with-ai` — Data Analytics with AI
- `/courses/business-analyst-with-ai` — Business Analyst with AI
- `/courses/cybersecurity-with-ai` — Cybersecurity with AI
- `/courses/embedded-systems-with-ai` — Embedded Systems with AI
- `/courses/full-stack-development-with-ai` — Full Stack Development with AI
- `/courses/soft-skills-placement-preparation` — Soft Skills & Placement Preparation
- `*` — Friendly 404 page (`NotFoundPage`)

---

## Folder Structure
```text
yantrix-edtech/
├── index.html                    # SEO, Open Graph & font preconnects
├── netlify.toml                  # Netlify SPA rewrite config
├── vercel.json                   # Vercel SPA rewrite config
├── package.json
└── src/
    ├── assets/                   # Official Yantrix logos (logo-light, logo-dark, logo-mark)
    ├── components/
    │   ├── graphics/             # GlassCard, GlossTile, GridBackground, MeshBackground, Eyebrow, CourseHeroVisual, ProjectIllustration
    │   ├── ui/                   # Accordion, Badge, Button, Carousel, FormField, Modal, Reveal, SectionHeading, StickyNav, Tabs
    │   ├── CourseEnquiryForm.jsx # Reusable client-validated demo enquiry form (split card & modal)
    │   ├── Navbar.jsx / MegaMenu.jsx / AnnouncementBar.jsx / Footer.jsx
    │   └── ... (Home page sections)
    ├── data/
    │   ├── courseDetails.js      # Full structured schema keyed by slug for all 7 courses
    │   ├── courses.js            # 7 real Yantrix courses + internal routes
    │   ├── navigation.js         # Mega-menu & nav links
    │   ├── sections.js           # Quiz, methodology, projects, trainers, testimonials, FAQs
    │   └── siteConfig.js         # Brand facts, centres, MoUs, disclaimer, stats
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── CoursePage.jsx        # Reusable GUVI-layout course detail page
    │   └── NotFoundPage.jsx
    └── styles/
        ├── tokens.css            # Brand palette, spacing & typography tokens
        ├── global.css            # Home & shared component styles
        ├── course.css            # Course detail page & graphics system styles
        └── responsive.css        # Breakpoints (1120px, 960px, 640px) + mobile bottom bar
```

---

## `courseDetails.js` Schema
Each entry in `src/data/courseDetails.js` is keyed by `slug` and follows:
`slug, title, category, icon, tagline, summary, externalUrl, facts{duration, level, mode, languages, location, labsOrProjects, batchSize}, highlights[], whatWeOffer[], whoShouldAttend[], outcomes[], modules[{n, title, sessions, month, topics[]}], tools[], included[], projects{capstone[], mini[]}, aiTrack, certification{title, points[]}, placementSupport[], batches[], mentors, reviews, faqs[], fee{amount|null, note}, related[]`.

---

## How to Run Locally
```bash
npm install
npm run dev
```
Production build:
```bash
npm run build
npm run preview
```

---

## Source Hierarchy & Design Decisions
1. **HCL GUVI (`guvi.in`) — Layout & UX Only**: Homepage cadence and dark/light course-page structure (sticky section nav, hero + facts row, split "Why this course" + enquiry card, eligibility cards, curriculum accordion, projects carousel, tools grid, certificate, fees/batches, FAQs, related courses, navy footer).
2. **Grexa AI (`grexa.ai`) — Visual Polish**: Glassmorphism cards, glossy 3D-style `GlossTile` icon tiles, subtle gradients, and `prefers-reduced-motion` support.
3. **SkillEcted (`skillected.com`) — Content Themes Only**: Learning outcomes, curriculum themes, audience bullets, and FAQ themes rewritten in Yantrix's voice without carrying over SkillEcted's brand, stats, timers, or partner logos.
4. **Yantrix Technologies (`yantrixtechnology.com`) — Branding & Facts**: Navy (`#02040c`), logo blue (`#2563eb`), official logos, 7 courses, 3 MoUs, Pune & Delhi centres, contact details (`+91 88060 03000`, `support@yantrixtechnology.com`), and placement disclaimer.

---

## Items Marked `VERIFY WITH YANTRIX` & Data Gaps
- `src/styles/tokens.css`: Exact primary brand hex (`#2563eb` approximated from logo).
- `src/data/courses.js` & `src/data/courseDetails.js`:
  - `badge: 'Trending'` flags.
  - Detailed module-by-module topic bullets and project titles across all 7 courses.
  - `fee.amount` is `null` (renders *"Enquire about fees"*) for the 5 courses where no public fee was confirmed (`data-science-with-ai-ml`, `data-analytics-with-ai`, `business-analyst-with-ai`, `embedded-systems-with-ai`, `full-stack-development-with-ai`). Confirmed fees: `₹1,20,000/-` (Cybersecurity with AI) and `₹40,000/-` (Soft Skills & Placement Preparation).
  - `reviews` is `null` (section hidden) until verified student reviews are supplied.
- `src/data/sections.js`:
  - `trainers`: Practitioner names, bios, and real photos (currently initials avatars).
  - `transitionStories` & `testimonials`: Real learner names, before/after roles, and quotes.
- `src/data/siteConfig.js`: Delhi centre exact suite/floor number and operating hours.
- `src/components/Footer.jsx`: Official social media profile URLs.

### Mentors Data (`src/data/mentors.js`)
- `mentors` holds trainer profiles from `yantrixtechnology.com` with `slug, name, role, spec, years, blurb, skills[], industry[], photo`.
- **Dharmendra Mandal**: On the live Yantrix site, his role line displays a company name (`Fourecia Emission Control Technologies`); normalized to `"Full Stack Trainer"` as instructed.
- **Hidden-name trainers**: Two trainers (`Cyber Security Trainer` 3+ yrs and `Data Science Trainer` 3+ yrs) had their names obscured in the reference screenshots and are left with `name: ''` so they are hidden from the UI until confirmed.
- **Technical Skills & Industry Experience**: Populated for `Mohit Pathak`; left empty (`[]`) for other trainers until confirmed from the live profile popups (empty blocks are automatically hidden in `MentorModal`).
- **Trainer Photos**: Initials avatars on a blue gradient are rendered until official photos are placed at `src/assets/mentors/<slug>.jpg`.

### Mentor Photo Folder & Expected Filenames (`public/mentors/`)
Because `src/data/mentors.js` references `/mentors/<slug>.png`, Vite serves these files from `public/mentors/`:
- `public/mentors/mohit-pathak.png` (Mohit Pathak)
- `public/mentors/sarim-shaikh.png` (Sarim Shaikh)
- `public/mentors/manish-mishra.png` (Manish Mishra)
- `public/mentors/mangesh-sambare.png` (Mangesh Sambare)
- `public/mentors/mohit-urkunde.png` (Mohit Urkunde)
- `public/mentors/sachin-jha.png` (Sachin Jha)
- `public/mentors/hariom-soni.png` (Hariom Soni)
- `public/mentors/trishita-paul.png` (Trishita Paul)
- `public/mentors/dharmendra-mandal.png` (Dharmendra Mandal)
- `public/mentors/manushree-sahay.png` (Manushree Sahay)
- `public/mentors/sakshi-mahipal.png` (Sakshi Mahipal)
- `public/mentors/sandeep-kaur-sidhu.png` (Sandeep Kaur Sidhu)
- `public/mentors/yuga-panghate.png` (Yuga Panghate)
- `public/mentors/mohd-tarique-ishtiyaque-ansari.png` (Mohd Tarique Ishtiyaque Ansari)
- `public/mentors/gaurav-patil.png` (Gaurav Patil)
- `public/mentors/saurabh-vapre.png` (Saurabh Vapre)
- `public/mentors/shubham-gadekar.png` (Shubham Gadekar)
- `public/mentors/vaibhav-kodape.png` (Vaibhav Kodape)
- `public/mentors/rishabh-rathore.png` (Rishabh Rathore)
- `public/mentors/mansi-yadav.png` (Mansi Yadav)

### Academic Collaboration & Placed Companies (`src/data/partners.js` & `src/data/placedCompanies.js`)
- `src/data/partners.js`: Lists Yantrix's 3 verified MoU partner institutions (`JSPM RSCOE Polytechnic`, `PDEA COE, Hadapsar`, `JSPM's JIMS`). Optional partner logos can be placed in `src/assets/partners/<slug>.png` and imported into `partners.js`; until supplied, clean typographic wordmarks are shown.
- `src/data/placedCompanies.js`: Currently exports `[]` because `yantrixtechnology.com` does not publish an explicit public list of placed-student companies or employer logos. When verified companies are added (with optional approved logos in `src/assets/placed/<slug>.png`), `<PlacedMarquee />` (`<LogoMarquee />`) automatically renders 1, 2, or 3 alternating marquee rows.

### The Yantrix Line Map, Gallery & MoUs (`src/data/lineMap.js`, `src/data/gallery.js`, `src/data/mous.js`)
- `src/data/lineMap.js`: Generates the 7 transit paths from `src/data/courses.js` via `buildTransitPath(y)`. To add a new course to the hero map:
  1. Add the course object to `src/data/courses.js` with a unique `id` and `slug`.
  2. Add a `lineStyles[id]` entry (`shortName`, `color`, `dash`) and a Y-coordinate slot in `ySlots` inside `src/data/lineMap.js`.
- `src/data/gallery.js`: Real WebP photos in `src/assets/photos/` with `col`/`row` bento spans (`12`-column desktop grid), `w`/`h` dimensions, and neutral captions (`// VERIFY WITH YANTRIX`).
- `src/data/mous.js`: 3 MoU poster WebPs (`mou-jspm-rscoe.webp`, `mou-jims.webp`, `mou-pdea.webp`) with exact printed names and locations (`// VERIFY WITH YANTRIX`).
- **Demo Deployment**: `index.html` uses `<meta name="robots" content="noindex, nofollow" />` and the Vercel canonical/`og:url` (`https://yantrix-edtech.vercel.app/`) while in demo mode.
