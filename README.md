# InvestoXpert Homepage — Frontend Assignment

Responsive homepage implementation built from the **InvestoXpert Figma design** using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`globals.css`)
- **Typography:** `Poppins` loaded via `next/font/google`
- **Icons:** `lucide-react`

---

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Run linting
npm run lint

# 4. Build for production
npm run build

# 5. Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Folder Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, brand colors, shadows & gradients
│   ├── layout.tsx           # Root layout, Poppins font, SEO metadata
│   └── page.tsx             # Server Component composing all 16 homepage sections
├── components/
│   ├── layout/
│   │   └── Footer.tsx       # Black 4-column footer
│   ├── sections/
│   │   ├── HeroSection.tsx            # 'use client' — Buy / Rent / AI tabs & search bar
│   │   ├── TrustedDevelopers.tsx      # Developer brand strip (& 50+ More)
│   │   ├── FeaturedProjects.tsx       # 'use client' — City selector + filter pills
│   │   ├── MarketCities.tsx           # 5-column market price grid
│   │   ├── InsightsCarousel.tsx       # 'use client' — 2×2 carousel pagination
│   │   ├── AwardsSection.tsx          # 2×2 awards & recognition grid
│   │   ├── ConsultationBanner.tsx     # Full-bleed dark CTA banner
│   │   ├── WhyInvestoXpert.tsx        # 4 value proposition cards
│   │   ├── PresenceSection.tsx        # 8 office cards + maroon stats bar
│   │   ├── VideoTestimonials.tsx      # 'use client' — Switcher + preview modal
│   │   ├── PastEventsCarousel.tsx     # 'use client' — Horizontal scroll carousel
│   │   ├── InvestmentJourney.tsx      # Alternating 6-step vertical timeline
│   │   ├── ValuesSection.tsx          # Team photo + overlapping 4-column values card
│   │   ├── FamilyCtaBanner.tsx        # Light grey connection banner
│   │   └── FaqSection.tsx             # 'use client' — Consultation split + accordion
│   └── ui/
│       ├── DeveloperLogoBadge.tsx     # Developer brand marks
│       ├── InvestoXpertLogo.tsx       # Brand pinwheel SVG + wordmark
│       ├── MediaHorizontalCard.tsx    # Shared card for Insights & Awards
│       └── SectionHeader.tsx          # Shared eyebrow + heading + subtitle
├── data/
│   └── homepage.ts                    # Typed content arrays
└── types/
    └── homepage.ts                    # TypeScript interfaces
public/
└── images/                            # Local image assets (replace with Figma exports anytime)
```

---

## Understanding of SSR & Next.js App Router

This project intentionally follows the **Server Components first** model of the Next.js App Router:

1. **Server Components by default (`src/app/page.tsx` & static sections):**  
   `page.tsx` and 10 presentational sections (`TrustedDevelopers`, `MarketCities`, `AwardsSection`, `ConsultationBanner`, `WhyInvestoXpert`, `PresenceSection`, `InvestmentJourney`, `ValuesSection`, `FamilyCtaBanner`, `Footer`) render HTML on the server with **zero client-side hydration JavaScript**, delivering strong SEO and fast First Contentful Paint.
2. **Client Components only at interactive leaves (`'use client'`):**  
   Only components requiring browser state or event handlers opt into client rendering:
   - `HeroSection`: `Buy` / `Rent` / `AI` search tabs, dropdown, and form submit.
   - `FeaturedProjects`: city selector dropdown, category filter pills, and active card highlight.
   - `InsightsCarousel` & `PastEventsCarousel`: pagination and horizontal scroll arrows.
   - `VideoTestimonials`: active story selection, pagination dots, and preview modal.
   - `FaqSection`: expandable accordion state.
3. **SSR vs Static / Dynamic Rendering:**  
   In the App Router, routes are statically pre-rendered by default when data is static (optimal speed & caching). To force **per-request SSR** once connected to a live database/API, simply pass `{ cache: 'no-store' }` to `fetch()` calls inside `page.tsx` (or opt out of caching in the route segment) — keeping data fetching on the server and passing typed props down to interactive Client Components.

---

## Responsiveness & Design Notes

- **Desktop (`1280px`–`1440px+`):** Full multi-column grids matching the Figma layout (`4-col` projects & offices, `5-col` cities, `2×2` insights & awards, alternating center-line timeline, overlapping values card).
- **Tablet (`768px`–`1024px`):** Clean `2-col`/`3-col` grid transitions with preserved spacing and legible typography.
- **Mobile (`375px`–`640px`):** Stacked hero search bar, horizontal snap-scrolling developer strip & events carousel, single-column left-aligned timeline, non-overlapping values card, and responsive accordion.

### Copy Fixes Applied from the Figma Mockup
- `"Resendential"` → `"Residential"` (Hero Type dropdown)
- `"Feature Projects"` / `"Featured Project in Gurgaon"` → `"Featured Projects"` / `"Featured Projects in Gurgaon"`
- `"Procession"` → `"Possession"` (Project cards)
- `"Click heer To View All"` → `"Click Here To View All"` (Awards CTA)
- `"YOUR JOURNEY START HERE"` → `"YOUR JOURNEY STARTS HERE"` (Consultation banner)
- `"InvestXpert"` → `"InvestoXpert"` (FAQ item #1)
- Footer column 3 heading changed from duplicate `"Contact Us"` to `"Company"`.

### Swapping in Original Figma Exports
All photography lives locally in `public/images/`. To use exact exported files from Figma, export the corresponding image layers and replace the files in `public/images/` keeping the same filenames (or update paths in `src/data/homepage.ts`).
