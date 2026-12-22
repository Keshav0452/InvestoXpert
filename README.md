# InvestoXpert Homepage

A responsive real estate homepage built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** based on the provided InvestoXpert Figma design.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Font:** Poppins (`next/font/google`)
- **Icons:** `lucide-react`

## Setup Instructions

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint
npm run lint

# Create production build
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, brand colors, shadows & gradients
│   ├── layout.tsx           # Root layout, Poppins font, metadata
│   └── page.tsx             # Server Component assembling all homepage sections
├── components/
│   ├── layout/
│   │   └── Footer.tsx
│   ├── sections/            # Individual homepage sections
│   └── ui/                  # Reusable UI elements (logo, headers, cards)
├── data/
│   └── homepage.ts          # Structured content for sections
└── types/
    └── homepage.ts          # TypeScript interfaces
public/
└── images/                  # Local static images
```

## Implementation Approach

### Server-Side Rendering (SSR) & Next.js App Router
The homepage follows a **Server Components first** architecture:

- **Server Components (default):** `src/app/page.tsx` and static sections (`TrustedDevelopers`, `MarketCities`, `AwardsSection`, `ConsultationBanner`, `WhyInvestoXpert`, `PresenceSection`, `InvestmentJourney`, `ValuesSection`, `FamilyCtaBanner`, and `Footer`) render HTML on the server with minimal client-side JavaScript for better SEO and faster initial load.
- **Client Components (`'use client'`):** Only interactive sections opt into client rendering:
  - `HeroSection` — `Buy` / `Rent` / `AI` search tabs, property type selector, and search input
  - `FeaturedProjects` — city dropdown, category filter pills, and card state
  - `InsightsCarousel` & `PastEventsCarousel` — carousel navigation controls
  - `VideoTestimonials` — story switcher, pagination dots, and preview modal
  - `FaqSection` — expandable accordion items
- **Data Flow & Rendering:** All homepage data is kept typed in `src/data/homepage.ts` and passed down from the Server Component as props. When integrated with a live API/CMS, uncached server-side `fetch()` calls can be made directly inside `page.tsx` to support per-request SSR without refactoring child components.

### Responsiveness
Layouts adapt cleanly across desktop, tablet, and mobile viewports:

- Multi-column grids scale down smoothly (`4/5 → 2/3 → 1` columns).
- Hero search controls stack vertically on smaller screens.
- Developer logos and past events support horizontal snap scrolling on mobile and tablet.
- The investment journey timeline switches from an alternating two-column layout on desktop to a single-column left-aligned timeline on mobile.
- Navigation, typography, spacing, and card padding adjust fluidly across breakpoints.
