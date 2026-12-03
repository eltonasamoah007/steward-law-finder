# Steward Law Finder: Homepage

Homepage for Steward Law Finder, a Ghanaian legal research platform (cases and
law reports, practice guides, legislation, templates and an AI assistant).
Visual direction: bold and high-contrast. A full-width Ghana photo hero under a
deep navy overlay, tight heavy sans headlines, navy sections alternating with
white, and an original Adinkra-inspired lattice as the brand texture.

## Tech stack

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS v4
- lucide-react for icons
- Fonts, loaded with `next/font`: Inter Tight (headlines), Geist (body and UI)
  and Geist Mono (citations)

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # run ESLint
```

## Project structure

```
app/
  layout.tsx          Root layout: fonts, Navbar, Footer
  page.tsx            Homepage: the sections in order
  not-found.tsx       Branded 404 page
  globals.css         Tailwind import, tokens, keyframes, `.reveal`
components/
  Navbar.tsx          Announcement bar + full-width navbar with mega menus (client)
  Logo.tsx            Diamond-and-ring mark and wordmark
  AdinkraPattern.tsx  Signature repeating lattice texture (SVG)
  Reveal.tsx          Fades content up when it scrolls into view (client)
  CountUp.tsx         Animated number counter (client)
  SectionHeading.tsx  Eyebrow + heading + description
  Hero.tsx            Photo hero, search form, stats band
  HowItWorks.tsx      Search / Read / Cite steps
  ProductTour.tsx     Scroll-driven tour with a pinned app screen (client)
  TourScreens.tsx     Mock screens: judgment, citator, statute timeline, AI
  FeatureTiles.tsx    Guides, templates and audience tiles
  Testimonial.tsx     Large pull quote
  Insights.tsx        Lead article plus list
  Faq.tsx             Animated accordion (client)
  FinalCta.tsx        Closing call to action
  Footer.tsx          Links, contact details, oversized wordmark
data/                 Placeholder content (replace with real data or an API)
  navigation.ts  search.ts  stats.ts  steps.ts  tour.ts
  testimonial.ts  insights.ts  faq.ts  footer.ts
public/images/guides/ Photos (hero, tiles, article cover)
```

## Design tokens

Defined in `app/globals.css` and used as Tailwind classes:

| Token | Value | Use |
| --- | --- | --- |
| `navy` / `navy-deep` | #0B2A5B / #071C3D | Headings, dark sections, footer |
| `brand` / `brand-dark` | #2563EB / #1D4ED8 | Primary buttons, links, accents |
| `brand-light` | #60A5FA | Blue accent on dark backgrounds |
| `canvas` | #F5F7FB | Alternate section background |
| `ink` | #0F172A | Body text |
| `muted` | #64748B | Secondary text |
| `line` | #E2E8F0 | Borders and dividers |

Fonts as utilities: `font-display` (Inter Tight), `font-sans` (Geist),
`font-mono` (Geist Mono). All motion is switched off for visitors who prefer
reduced motion.

## Changing content

All text on the homepage comes from the files in `data/`. Components do not
contain page copy. To replace the placeholder content with a database or API,
keep the types exported from each data file and have the components receive
the same shapes.

Practice guide photos: add the file to `public/images/guides/` and set the
`image` field for that guide in `data/guides.ts`.

## Known placeholders and next steps

- Only the homepage exists. Links to `/cases`, `/guides`, `/legislation`,
  `/templates`, `/ai-assistant`, `/pricing`, `/contact`, `/demo`, `/insights`, `/help`, `/citator`, `/students`, `/login`, `/signup`, `/search`
  and the footer pages lead to the 404 page.
- The search form submits to `/search?type=...&q=...` (a plain GET form).
  The `/search` page still needs to be built.
- Sample content that must be replaced before launch: the stats in
  `data/stats.ts`, the testimonial in `data/testimonial.ts` (needs a real,
  approved quote), the articles in `data/insights.ts`, the contact details in
  `data/footer.ts`, and the payment and student-plan answers in `data/faq.ts`.
- The product tour screens (`TourScreens.tsx`) use illustrative text: the
  citing cases and the Act 992 amendment shown are mock examples, not real
  legal content.
- The hero photo (`court.png`) is only 1200px wide. Replace it with a
  high-resolution photo (2400px or wider) that you have the rights to use.
- Footer social links point to each platform's home page. Replace them with
  Steward's real accounts and add logos.
- The copyright text is stored in `data/footer.ts`.