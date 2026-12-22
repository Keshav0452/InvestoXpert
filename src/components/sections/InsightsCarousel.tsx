"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaHorizontalCard } from "@/components/ui/MediaHorizontalCard";
import type { MediaStory } from "@/types/homepage";

interface InsightsCarouselProps {
  insights: MediaStory[];
}

export function InsightsCarousel({ insights }: InsightsCarouselProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(insights.length / pageSize));

  const visibleItems = insights.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize
  );

  const handlePrev = () =>
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setPageIndex((prev) => (prev + 1) % totalPages);

  return (
    <section id="insights" className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <SectionHeader
            eyebrow="MARKET INTELLIGENCE"
            title="Insights That Move Markets"
            subtitle="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
          />

          {/* Mobile/tablet controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous insights"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e5194b] text-white shadow-md hover:bg-[#c8133f] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next insights"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e5194b] text-white shadow-md hover:bg-[#c8133f] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Carousel Container with flanking desktop arrows */}
        <div className="relative mt-8">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous insights"
            className="hidden lg:flex absolute -left-14 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-[#e5194b] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#c8133f] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {visibleItems.map((story) => (
              <MediaHorizontalCard key={story.id} story={story} />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next insights"
            className="hidden lg:flex absolute -right-14 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-[#e5194b] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#c8133f] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
