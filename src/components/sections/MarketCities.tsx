import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { MarketCity } from "@/types/homepage";

interface MarketCitiesProps {
  cities: MarketCity[];
}

export function MarketCities({ cities }: MarketCitiesProps) {
  return (
    <section id="markets" className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="Explore Market"
          title="Fastest Growing Real Estate Markets in India"
          subtitle="Explore high potential cities driving India's real estate growth and investment returns."
          align="split"
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {cities.map((city) => (
            <article
              key={city.id}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white card-shadow transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-[160px] w-full overflow-hidden">
                <Image
                  src={city.image}
                  alt={`${city.name} real estate skyline`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[16px] font-semibold text-[#111111]">
                  {city.name}
                </h3>
                <p className="mt-1 text-[11px] text-[#6b7280]">
                  Avg Price{" "}
                  <span className="ml-1 font-semibold text-[#111111]">
                    {city.avgPrice}
                  </span>
                  <span className="text-[#6b7280]">/ sq. ft.</span>
                </p>
                <Link
                  href="#featured-projects"
                  className="mt-3.5 flex w-full items-center justify-between rounded-md border border-gray-200 px-3.5 py-2 text-[11px] font-medium text-[#6b7280] transition-colors hover:border-[#e5194b] hover:bg-[#e5194b] hover:text-white"
                >
                  <span>Explore {city.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
