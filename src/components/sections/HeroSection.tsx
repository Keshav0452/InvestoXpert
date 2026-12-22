"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Search, Sparkles } from "lucide-react";
import { InvestoXpertLogo } from "@/components/ui/InvestoXpertLogo";
import type { PropertyIntent } from "@/types/homepage";

const INTENT_TABS: PropertyIntent[] = ["Buy", "Rent", "AI"];
const PROPERTY_TYPES = [
  "Residential",
  "Commercial",
  "Plots & Villas",
  "Luxury Residences",
];

export function HeroSection() {
  const [activeIntent, setActiveIntent] = useState<PropertyIntent>("Buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [query, setQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim() || "top verified projects";
    setSearchMessage(
      activeIntent === "AI"
        ? `AI Assistant is analyzing "${target}" (${propertyType})...`
        : `Showing ${activeIntent.toLowerCase()} listings for ${propertyType} in "${target}".`
    );
    const el = document.getElementById("featured-projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] xl:min-h-[880px] w-full flex flex-col justify-between overflow-hidden bg-[#050505]"
    >
      {/* Background Hero Photography */}
      <Image
        src="/images/hero-family.jpg"
        alt="Happy multi-generational Indian family at home"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_22%] sm:object-[62%_20%]"
      />

      {/* Left-to-right dramatic dark gradient matching Figma */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black via-black/82 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 sm:px-8 lg:px-14 py-5 sm:py-7">
          <Link href="#home" aria-label="InvestoXpert Home">
            <InvestoXpertLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-white/90">
            <Link
              href="#featured-projects"
              className="hover:text-white transition-colors"
            >
              Projects
            </Link>
            <Link
              href="#markets"
              className="hover:text-white transition-colors"
            >
              Markets
            </Link>
            <Link
              href="#insights"
              className="hover:text-white transition-colors"
            >
              Insights
            </Link>
            <Link
              href="#presence"
              className="hover:text-white transition-colors"
            >
              Offices
            </Link>
            <Link href="#faqs" className="hover:text-white transition-colors">
              FAQs
            </Link>
          </nav>

          <Link
            href="#consultation"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 sm:px-7 py-2.5 text-[13px] font-semibold text-[#111111] shadow-md transition-all hover:bg-[#fde7ed] hover:text-[#e5194b]"
          >
            Contact Us
          </Link>
        </div>
      </header>

      {/* Main Hero Copy + Floating Search */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-14 pb-10 sm:pb-14 pt-8 lg:pt-12 flex flex-col gap-10 lg:gap-14">
        <div className="max-w-[540px]">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
            TRUSTED BY 10,000+ PROPERTY BUYERS
          </p>
          <h1 className="mt-3 text-[44px] sm:text-[64px] lg:text-[76px] font-bold leading-[0.98] tracking-[-0.03em] text-white">
            India&rsquo;s
          </h1>
          <p className="mt-2 text-2xl sm:text-[32px] lg:text-[36px] font-bold leading-tight tracking-[-0.02em] text-white">
            <span className="text-[#e5194b]">#1</span> Real Estate Partner
          </p>
          <p className="mt-5 max-w-[460px] text-sm sm:text-[15px] font-normal leading-relaxed text-white/85">
            We don&rsquo;t just help you find a property. From identifying
            high-potential opportunities to supporting you beyond the purchase,
            InvestoXpert brings the expertise needed to help you invest with
            confidence all across India.
          </p>
        </div>

        {/* Search Tabs & Bar */}
        <div className="w-full max-w-[1140px]">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Property search mode"
            className="inline-flex overflow-hidden rounded-t-xl border border-white/15 border-b-0 bg-black/55 backdrop-blur-md"
          >
            {INTENT_TABS.map((tab) => {
              const isActive = activeIntent === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIntent(tab)}
                  className={`flex items-center justify-center gap-1.5 px-6 sm:px-10 py-3 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#8d8d8d]/90 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  {tab === "AI" && <Sparkles className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>

          {/* White Search Container */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-0 rounded-b-xl rounded-tr-xl bg-white p-4 sm:p-5 lg:px-7 lg:py-5 shadow-2xl"
          >
            {/* Type Dropdown */}
            <div className="flex flex-col lg:w-[230px] lg:pr-6 lg:border-r lg:border-gray-200">
              <label
                htmlFor="hero-property-type"
                className="text-xs font-medium text-[#6b7280]"
              >
                Type
              </label>
              <div className="relative mt-1 flex items-center">
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-7 text-[15px] font-medium text-[#111111] focus:outline-none cursor-pointer"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-[#111111]" />
              </div>
            </div>

            {/* Where Search Input */}
            <div className="flex flex-1 flex-col lg:px-7">
              <label
                htmlFor="hero-location-search"
                className="text-xs font-medium text-[#6b7280]"
              >
                Where
              </label>
              <div className="mt-1 flex items-center gap-2.5 border-b border-gray-200 lg:border-b-0 pb-2 lg:pb-0">
                <Search className="h-4 w-4 shrink-0 text-[#6b7280]" />
                <input
                  id="hero-location-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    activeIntent === "AI"
                      ? "Ask AI: e.g. 3 BHK in Gurgaon under 3 Cr with high ROI..."
                      : "Search by location, project, builder, PIN code, or ask AI..."
                  }
                  className="w-full bg-transparent text-xs sm:text-[13px] text-[#111111] placeholder:text-[#9ca3af] focus:outline-none"
                />
                <Sparkles className="h-4 w-4 shrink-0 text-[#6b7280]" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full lg:w-auto shrink-0 rounded-lg bg-[#e5194b] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#c8133f] cursor-pointer"
            >
              Browse Properties
            </button>
          </form>

          {searchMessage && (
            <p className="mt-2.5 text-xs font-medium text-white/90 bg-black/50 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#e5194b]" />
              {searchMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
