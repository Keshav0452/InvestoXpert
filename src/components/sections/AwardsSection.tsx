import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaHorizontalCard } from "@/components/ui/MediaHorizontalCard";
import type { MediaStory } from "@/types/homepage";

interface AwardsSectionProps {
  awards: MediaStory[];
}

export function AwardsSection({ awards }: AwardsSectionProps) {
  return (
    <section
      id="awards"
      className="w-full bg-[#f3f6f8] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="AWARD & RECOGNITION"
          title="A Decade of Trust. A Legacy of Excellence."
          subtitle="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {awards.map((award) => (
            <MediaHorizontalCard key={award.id} story={award} />
          ))}
        </div>

        <Link
          href="#presence"
          className="mt-8 flex w-full items-center justify-center rounded-md bg-[#e5194b] py-3.5 text-xs sm:text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#c8133f]"
        >
          Click Here To View All
        </Link>
      </div>
    </section>
  );
}
