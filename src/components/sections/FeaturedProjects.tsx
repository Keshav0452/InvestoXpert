"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { CardDeveloperChip } from "@/components/ui/DeveloperLogoBadge";
import type {
  CityKey,
  ProjectCategory,
  ProjectItem,
} from "@/types/homepage";

interface FeaturedProjectsProps {
  projects: ProjectItem[];
}

const FILTER_CATEGORIES: ProjectCategory[] = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under Construction",
];

const CITIES: CityKey[] = ["Gurgaon", "Noida", "Pune", "Mumbai", "Bangalore"];

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const [selectedCity, setSelectedCity] = useState<CityKey>("Gurgaon");
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Newest");
  const [highlightedId, setHighlightedId] = useState<string>(
    projects[0]?.id ?? ""
  );

  const filteredProjects = useMemo(() => {
    const byCategory = projects.filter((p) =>
      p.categories.includes(activeCategory)
    );
    const pool = byCategory.length > 0 ? byCategory : projects;
    // Keep 4 cards visible by prioritizing the selected city
    const prioritized = [...pool].sort((a, b) => {
      const aMatch = a.city === selectedCity ? -1 : 0;
      const bMatch = b.city === selectedCity ? -1 : 0;
      return aMatch - bMatch;
    });
    return prioritized.slice(0, 4);
  }, [projects, activeCategory, selectedCity]);

  return (
    <section
      id="featured-projects"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        {/* Top Row: Eyebrow + City Heading + Filter Pills */}
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#e5194b]">
              Featured Projects
            </p>

            <div className="relative mt-1 inline-flex items-center">
              <button
                type="button"
                onClick={() => setCityMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 text-2xl sm:text-[28px] lg:text-[32px] font-semibold tracking-[-0.02em] text-[#111111] cursor-pointer"
                aria-expanded={cityMenuOpen}
                aria-haspopup="listbox"
              >
                <span>Featured Projects in {selectedCity}</span>
                <ChevronDown
                  className={`h-6 w-6 fill-[#e5194b] text-[#e5194b] transition-transform ${
                    cityMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {cityMenuOpen && (
                <ul
                  role="listbox"
                  aria-label="Select city"
                  className="absolute left-0 top-full z-30 mt-2 w-48 rounded-xl border border-gray-200 bg-white py-1.5 shadow-xl"
                >
                  {CITIES.map((city) => (
                    <li key={city}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={city === selectedCity}
                        onClick={() => {
                          setSelectedCity(city);
                          setCityMenuOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors cursor-pointer ${
                          city === selectedCity
                            ? "bg-[#fde7ed] font-semibold text-[#e5194b]"
                            : "text-[#374151] hover:bg-gray-50"
                        }`}
                      >
                        {city}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="mt-1 text-xs sm:text-[13px] text-[#6b7280]">
              Curated opportunities matching your search.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md border px-3.5 py-2 text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#e5194b] bg-[#e5194b] text-white shadow-sm"
                      : "border-gray-200 bg-white text-[#374151] hover:border-[#e5194b]/50 hover:text-[#e5194b]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
            <Link
              href="#markets"
              className="ml-1 inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[#e5194b] hover:underline"
            >
              View All Projects
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 4-Column Project Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project, idx) => {
            const isActive = highlightedId
              ? highlightedId === project.id
              : idx === 0;
            return (
              <article
                key={project.id}
                onMouseEnter={() => setHighlightedId(project.id)}
                className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white card-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Image Slot */}
                <div className="relative h-[180px] w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-[10px] font-semibold text-[#111111] shadow-sm">
                    {project.badge}
                  </span>
                  <div className="absolute bottom-2.5 left-3">
                    <CardDeveloperChip developer={project.developer} />
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[16px] font-semibold text-[#111111] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6b7280]">
                    {project.location}
                  </p>

                  <p className="mt-3 text-[15px] font-semibold text-[#111111]">
                    {project.price}{" "}
                    <span className="text-xs font-normal text-[#6b7280]">
                      Onwards
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6b7280]">
                    {project.configuration}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#6b7280]">
                      Possession: {project.possession}
                    </span>
                    <span className="shrink-0 rounded-full border border-emerald-500/70 bg-emerald-50 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-700">
                      Investment Score: {project.investmentScore}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setHighlightedId(project.id);
                      const el = document.getElementById("consultation");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`mt-4 flex w-full items-center justify-between rounded-md px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#e5194b] hover:bg-[#c8133f]"
                        : "bg-[#9ca3af] hover:bg-[#e5194b]"
                    }`}
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
