# Yantrix Technologies — EdTech Web Platform

A modern, responsive React + Vite frontend for **Yantrix Technologies**, an IT training institute with online cohorts and classroom centres in Pune and Delhi.

---

## Tech Stack
- **React 18** + **Vite 5**
- **Plain CSS** with custom design tokens (`src/styles/tokens.css`, `global.css`, `responsive.css`)
- **lucide-react** for crisp, accessible iconography
- **Google Fonts**: Plus Jakarta Sans (headings) & Inter (body)

---

## Folder Structure
```text
yantrix-edtech/
├── index.html                  # SEO, Open Graph & font preconnects
├── netlify.toml                # Netlify SPA deployment config
├── vercel.json                 # Vercel SPA deployment config
├── package.json
└── src/
    ├── assets/                 # Official Yantrix logos (logo-light, logo-dark, logo-mark)
    ├── components/
    │   ├── ui/                 # Reusable primitives (Accordion, Badge, Button, Carousel, Reveal, SectionHeading, Tabs)
    │   ├── AnnouncementBar.jsx # Dismissible navy promo banner
    │   ├── Navbar.jsx          # Sticky header, search, keyboard-accessible mega-menus & mobile drawer
    │   ├── MegaMenu.jsx
    │   ├── Hero.jsx            # Split hero with glass cards
    │   ├── PartnersStrip.jsx   # Verified 3 MoU academic partners
    │   ├── TrendingSkills.jsx  # Filterable 7-course grid
    │   ├── CourseCard.jsx
    │   ├── CourseFinder.jsx    # 3-question interactive course recommendation quiz
    │   ├── FeaturedPrograms.jsx# Flagship programs with expandable syllabus accordions
    │   ├── WhyYantrix.jsx      # 8 value-proposition tiles
    │   ├── LearningMethodology.jsx # 4-step scroll-linked progress timeline
    │   ├── LearnByDoing.jsx    # Tabbed hands-on project showcase
    │   ├── TrainersSection.jsx # Filterable mentor/practitioner grid
    │   ├── PlacementSupport.jsx# 4-step career flow + disclaimer
    │   ├── SuccessStories.jsx  # Transition cards + swipe/keyboard testimonial carousel
    │   ├── StatsBand.jsx       # Count-up band (confirmed facts only)
    │   ├── AboutCentres.jsx    # Institute overview + Pune & Delhi centres
    │   ├── CorporateAndResources.jsx # Institutional CTA + webinars/resources strip
    │   ├── FaqSection.jsx      # Searchable 10-question FAQ accordion
    │   ├── ContactSection.jsx  # Frontend-validated demo enquiry form
    │   ├── Footer.jsx          # Multi-column navy footer
    │   └── FloatingActions.jsx # Floating "Book a demo" CTA + Back-to-top
    ├── data/
    │   ├── courses.js          # 7 real Yantrix courses + syllabus outlines
    │   ├── navigation.js       # Mega-menu & nav links
    │   ├── sections.js         # Quiz, methodology, projects, trainers, testimonials, FAQs
    │   └── siteConfig.js       # Brand facts, centres, MoUs, disclaimer, stats
    └── styles/
        ├── tokens.css          # Brand palette, spacing & typography tokens
        ├── global.css          # Component & section styles
        └── responsive.css      # Breakpoints (1120px, 960px, 640px)
```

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
1. **HCL GUVI (`guvi.in`) — Primary Structure & UX**: Section cadence, mega-menu layout, snap-scrolling category tabs, course finder banner, project showcase tabs, alumni transition cards, and multi-column navy footer.
2. **Grexa AI (`grexa.ai`) — Visual Polish**: Soft glass-style floating cards, subtle gradient accents, generous spacing, and restrained motion (`prefers-reduced-motion` supported).
3. **SkillEcted (`skillected.com`) — Content Themes**: Value messaging (live classes + recorded revision, 1-on-1 mentorship, live doubt solving, hands-on projects, certification, placement cell workflow, and beginner-friendly FAQs) rewritten in Yantrix's voice.
4. **Yantrix Technologies (`yantrixtechnology.com`) — Branding & Facts**: Navy (`#02040c`) and logo blue (`#2563eb`), official logo assets, 7 real courses, 3 MoUs, Pune & Delhi centres, contact details (`+91 88060 03000`, `support@yantrixtechnology.com`), and placement disclaimer.

---

## Items Marked `VERIFY WITH YANTRIX`
All unverified or placeholder items are annotated with `// VERIFY WITH YANTRIX` in `src/data/*` and `src/components/Footer.jsx`:
- `src/styles/tokens.css`: Exact primary brand hex (`#2563eb` approximated from logo).
- `src/data/courses.js`: `badge: 'Trending'` flags and detailed module-by-module syllabus breakdowns.
- `src/data/sections.js`:
  - `projectTracks`: Exact project titles & deliverables per track.
  - `trainers`: Practitioner names, bios, and real photos (currently initials avatars).
  - `transitionStories` & `testimonials`: Real learner names, before/after roles, and quotes.
  - `faqs`: Fee/instalment/refund wording and Delhi centre schedule.
- `src/data/siteConfig.js`: Delhi centre exact suite/floor number and operating hours.
- `src/components/Footer.jsx`: Official social media profile URLs (LinkedIn, Instagram, YouTube).
