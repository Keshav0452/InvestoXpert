import Image from "next/image";
import { ClipboardCheck, Handshake, ShieldCheck, Trophy } from "lucide-react";
import type { ValuePillar } from "@/types/homepage";

interface ValuesSectionProps {
  pillars: ValuePillar[];
}

function PillarIcon({ icon }: { icon: ValuePillar["icon"] }) {
  const cls = "h-10 w-10 text-[#111111] stroke-[1.75]";
  switch (icon) {
    case "shield":
      return <ShieldCheck className={cls} />;
    case "clipboard":
      return <ClipboardCheck className={cls} />;
    case "handshake":
      return <Handshake className={cls} />;
    case "trophy":
      return <Trophy className={cls} />;
  }
}

export function ValuesSection({ pillars }: ValuesSectionProps) {
  return (
    <section
      id="values"
      className="w-full bg-white py-14 sm:py-16 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Heading */}
          <div className="lg:col-span-5 lg:pt-4">
            <h2 className="text-3xl sm:text-[40px] lg:text-[46px] font-semibold leading-tight tracking-[-0.025em] text-[#111111]">
              What We Stand For
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 block h-[2px] w-11 bg-[#4b5563]"
            />
            <p className="mt-5 max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#6b7280]">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>

          {/* Right Team Group Photo */}
          <div className="lg:col-span-7">
            <div className="relative h-[280px] sm:h-[360px] lg:h-[420px] w-full overflow-hidden rounded-sm shadow-md">
              <Image
                src="/images/team-group.jpg"
                alt="InvestoXpert team members standing together"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Overlapping 4-Column White Values Card */}
        <div className="relative z-10 mt-6 lg:-mt-20 lg:mr-10 rounded-xl border border-gray-100 bg-white px-6 py-8 sm:px-8 sm:py-10 card-shadow-lg">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-200">
            {pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col items-center text-center lg:px-6"
              >
                <div className="flex h-12 w-12 items-center justify-center">
                  <PillarIcon icon={pillar.icon} />
                </div>
                <h3 className="mt-4 text-xs sm:text-[13px] font-bold uppercase tracking-[0.04em] text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#6b7280] max-w-[210px]">
                  {pillar.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-[1.5px] w-10 bg-[#4b5563]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
