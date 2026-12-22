# InvestoXpert — Real Estate Homepage

A modern, responsive real estate homepage built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

**Live Demo:** https://investo-xpert-sigma.vercel.app/

## Features

- **Navigation & Hero Search** — Responsive header with mobile menu drawer, property search supporting **Buy**, **Rent**, and **AI** modes, property type selector, location search input, and key platform metrics.
- **Trusted Developers** — Brand showcase strip highlighting leading real estate developers with horizontal scroll support on smaller screens.
- **Featured Projects** — Interactive city selector dropdown and category filter pills (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under Construction`) with project cards showing pricing, configuration, possession timeline, and investment score.
- **Fastest Growing Markets** — Overview of high-potential Indian real estate markets with average price per sq. ft.
- **Market Intelligence & Awards** — Paginated 2×2 market insights carousel and awards recognition grid using a shared horizontal media card component.
- **Why InvestoXpert** — Key value propositions highlighting verified developer partnerships, strategic advisory, research-led insights, and end-to-end support.
- **Pan-India & Global Presence** — Office directory across Noida HQ, Gurgaon, Dubai, Mumbai, Pune, Bangalore, Hyderabad, and Kolkata with map links, appointment CTAs, and a summary stats banner.
- **Video Testimonials** — Interactive testimonial switcher with pagination dots, side preview cards, and a video preview modal.
- **Past Events** — Horizontal snap-scrolling gallery of real estate expos and events with carousel navigation.
- **Investment Journey** — Six-step buying process timeline transitioning from an alternating two-column layout on desktop to a single-column vertical timeline on mobile.
- **Core Values & Consultation CTAs** — Company values showcase, consultation banners, and an expandable FAQ accordion.
- **Footer** — Multi-column footer with company details, contact info, navigation links, and resources.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Typography:** Poppins via `next/font/google`
- **Icons:** `lucide-react`

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Keshav0452/InvestoXpert.git
cd InvestoXpert

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the development server with hot reload |
| `npm run lint` | Runs ESLint checks |
| `npm run build` | Creates an optimized production build |
| `npm start` | Serves the production build |

## Environment Variables

No environment variables are required to run this project locally or deploy it. All data is managed locally in `src/data/homepage.ts`.

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, brand colors, shadows & gradients
│   ├── layout.tsx           # Root layout, Poppins font configuration, metadata
│   └── page.tsx             # Server Component assembling all homepage sections
├── components/
│   ├── layout/
│   │   └── Footer.tsx       # Site footer
│   ├── sections/            # Page sections (Hero, Projects, Markets, FAQs, etc.)
│   └── ui/                  # Reusable UI primitives (logo, headers, cards)
├── data/
│   └── homepage.ts          # Typed content arrays for all sections
└── types/
    └── homepage.ts          # TypeScript interfaces
public/
└── images/                  # Static local image assets
```

## Architecture & Rendering Approach

### Server-Side Rendering (SSR) & Next.js App Router
The app follows a **Server Components first** approach to minimize client-side JavaScript and optimize SEO and initial load speed:

- **Server Components (default):** `src/app/page.tsx` and static sections (`TrustedDevelopers`, `MarketCities`, `AwardsSection`, `ConsultationBanner`, `WhyInvestoXpert`, `PresenceSection`, `InvestmentJourney`, `ValuesSection`, `FamilyCtaBanner`, and `Footer`) render HTML on the server with no unnecessary hydration overhead.
- **Client Components (`'use client'`):** Only interactive modules requiring local browser state or event handlers opt into client rendering:
  - `HeroSection` — mobile navigation drawer, search mode tabs (`Buy` / `Rent` / `AI`), dropdown, and form submission
  - `FeaturedProjects` — city selector dropdown, category filter pills, and active card highlight
  - `InsightsCarousel` & `PastEventsCarousel` — carousel pagination and scrolling controls
  - `VideoTestimonials` — testimonial switcher, pagination dots, and preview modal
  - `FaqSection` — accordion expand/collapse state
- **Data Flow & Live SSR Readiness:** Typed content from `src/data/homepage.ts` is passed down as props from the Server Component. When connected to a live CMS or backend API, uncached server-side `fetch()` calls can be placed directly in `page.tsx` for per-request SSR without changing child component interfaces.

### Responsive Design
- **Desktop (`1280px`+):** Full multi-column grids (`4-col` projects/offices, `5-col` markets, `2×2` insights/awards), alternating center-line timeline, and overlapping values card.
- **Tablet (`768px`–`1024px`):** Balanced `2-col` and `3-col` grids with responsive typography and spacing.
- **Mobile (`375px`–`640px`):** Hamburger navigation drawer, vertically stacked hero search bar, horizontal snap-scrolling developer strip and events gallery, single-column left-aligned timeline, and mobile-friendly stacked cards.
