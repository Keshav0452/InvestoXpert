import Link from "next/link";
import { DeveloperStripLogo } from "@/components/ui/DeveloperLogoBadge";
import type { DeveloperBrand } from "@/types/homepage";

interface TrustedDevelopersProps {
  developers: DeveloperBrand[];
}

export function TrustedDevelopers({ developers }: TrustedDevelopersProps) {
  return (
    <section
      aria-label="Our trusted developers"
      className="w-full bg-[#f5f5f5] border-b border-gray-200/80"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <div className="shrink-0 lg:border-r lg:border-[#111111]/40 lg:pr-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#111111] leading-snug">
              OUR TRUSTED
              <br className="hidden lg:block" /> DEVELOPERS
            </p>
          </div>

          <div className="flex items-center gap-7 sm:gap-10 lg:gap-0 lg:justify-between flex-1 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {developers.map((dev) => (
              <div
                key={dev.id}
                className="shrink-0 opacity-90 hover:opacity-100 transition-opacity"
                title={dev.name}
              >
                <DeveloperStripLogo id={dev.id} />
              </div>
            ))}
            <Link
              href="#featured-projects"
              className="shrink-0 rounded-lg border border-[#111111]/70 bg-white px-4 py-2 text-[11px] font-semibold text-[#111111] hover:border-[#e5194b] hover:text-[#e5194b] transition-colors"
            >
              &amp; 50+ More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
