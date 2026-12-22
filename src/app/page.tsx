import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedDevelopers } from "@/components/sections/TrustedDevelopers";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { MarketCities } from "@/components/sections/MarketCities";
import { InsightsCarousel } from "@/components/sections/InsightsCarousel";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";
import { WhyInvestoXpert } from "@/components/sections/WhyInvestoXpert";
import { PresenceSection } from "@/components/sections/PresenceSection";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { PastEventsCarousel } from "@/components/sections/PastEventsCarousel";
import { InvestmentJourney } from "@/components/sections/InvestmentJourney";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { FamilyCtaBanner } from "@/components/sections/FamilyCtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/layout/Footer";
import {
  AWARDS_LIST,
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  JOURNEY_STEPS,
  MARKET_CITIES,
  MARKET_INSIGHTS,
  OFFICE_LOCATIONS,
  PAST_EVENTS,
  PRESENCE_STATS,
  TRUSTED_DEVELOPERS,
  VALUE_PILLARS,
  VIDEO_TESTIMONIALS,
  WHY_FEATURES,
} from "@/data/homepage";

/**
 * Server Component (Next.js App Router)
 * Renders the full homepage HTML on the server for SEO and fast First Contentful Paint.
 * Only interactive islands (Hero search, FeaturedProjects filters, Carousels,
 * VideoTestimonials switcher/modal, and FaqSection accordion) opt into `'use client'`.
 */
export default async function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white">
      <HeroSection />
      <TrustedDevelopers developers={TRUSTED_DEVELOPERS} />
      <FeaturedProjects projects={FEATURED_PROJECTS} />
      <MarketCities cities={MARKET_CITIES} />
      <InsightsCarousel insights={MARKET_INSIGHTS} />
      <AwardsSection awards={AWARDS_LIST} />
      <ConsultationBanner />
      <WhyInvestoXpert features={WHY_FEATURES} />
      <PresenceSection offices={OFFICE_LOCATIONS} stats={PRESENCE_STATS} />
      <VideoTestimonials testimonials={VIDEO_TESTIMONIALS} />
      <PastEventsCarousel events={PAST_EVENTS} />
      <InvestmentJourney steps={JOURNEY_STEPS} />
      <ValuesSection pillars={VALUE_PILLARS} />
      <FamilyCtaBanner />
      <FaqSection faqs={FAQ_ITEMS} />
      <Footer />
    </main>
  );
}
