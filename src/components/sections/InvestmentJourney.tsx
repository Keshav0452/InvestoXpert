import Image from "next/image";
import {
  Building2,
  Handshake,
  Headphones,
  IndianRupee,
  Search,
  UserCheck,
} from "lucide-react";
import type { JourneyStep } from "@/types/homepage";

interface InvestmentJourneyProps {
  steps: JourneyStep[];
}

function JourneyIcon({ icon }: { icon: JourneyStep["icon"] }) {
  const cls = "h-7 w-7 sm:h-8 sm:w-8 text-[#e5194b]";
  switch (icon) {
    case "search":
      return <Search className={cls} />;
    case "expert":
      return <UserCheck className={cls} />;
    case "visit":
      return <Building2 className={cls} />;
    case "loan":
      return <IndianRupee className={cls} />;
    case "book":
      return <Handshake className={cls} />;
    case "support":
      return <Headphones className={cls} />;
  }
}

export function InvestmentJourney({ steps }: InvestmentJourneyProps) {
  return (
    <section
      id="journey"
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        {/* Top Split Banner */}
        <div className="grid grid-cols-1 overflow-hidden rounded-t-lg md:grid-cols-2 bg-[#060b12]">
          <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#e5194b]">
              OUR INVESTMENT JOURNEY
            </p>
            <h2 className="mt-3 text-3xl sm:text-[38px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-4 max-w-md text-xs sm:text-[13px] leading-relaxed text-white/75">
              Finding the right home doesn&rsquo;t have to be complicated. Our
              team guides you from property search to home ownership.
            </p>
          </div>
          <div className="relative min-h-[240px] sm:min-h-[300px] w-full">
            <Image
              src="/images/journey-banner.jpg"
              alt="Real estate advisor guiding homebuyers with miniature building model"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Commitment Heading */}
        <div className="pt-12 pb-10 sm:pt-14 sm:pb-12 text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.08em] text-[#111111]">
            OUR COMMITMENT. YOUR GROWTH.
          </p>
          <span
            aria-hidden="true"
            className="mx-auto mt-3 block h-[2px] w-14 bg-[#e5194b]"
          />
          <p className="mx-auto mt-4 max-w-lg text-xs sm:text-[13px] leading-relaxed text-[#4b5563]">
            Our experts guide you through every stage with clear advice, honest
            support, and complete transparency.
          </p>
        </div>

        {/* Alternating 2-Column Vertical Timeline (Single column on mobile) */}
        <div className="relative">
          {/* Center vertical line (desktop) / left line (mobile) */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-[1.5px] bg-[#111111] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-12">
            {steps.map((step) => {
              const isImageLeft = step.layout === "image-left";
              return (
                <div
                  key={step.number}
                  className="relative grid grid-cols-1 gap-6 pl-9 md:grid-cols-2 md:gap-12 md:pl-0 items-center"
                >
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-6 h-2.5 w-2.5 rounded-full bg-[#111111] ring-4 ring-white md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  />

                  {/* Photo Block */}
                  <div
                    className={`${
                      isImageLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                    }`}
                  >
                    <div className="relative h-[200px] sm:h-[225px] w-full overflow-hidden rounded-lg shadow-sm">
                      <Image
                        src={step.image}
                        alt={`${step.number} ${step.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Step Content Block */}
                  <div
                    className={`flex items-start justify-between gap-4 ${
                      isImageLeft
                        ? "md:order-2 md:pl-4"
                        : "md:order-1 md:flex-row-reverse md:pr-4 md:text-right"
                    }`}
                  >
                    <div
                      className={`flex items-start gap-4 flex-1 ${
                        isImageLeft ? "" : "md:flex-row-reverse"
                      }`}
                    >
                      <span className="text-2xl sm:text-[26px] font-medium text-[#111111] leading-none shrink-0">
                        {step.number}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-[20px] font-medium text-[#111111] leading-snug">
                          {step.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className={`mt-2 block h-[1.5px] w-6 bg-[#111111] ${
                            isImageLeft ? "" : "md:ml-auto"
                          }`}
                        />
                        <p className="mt-2 text-xs font-semibold text-[#111111]">
                          {step.subtitle}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4b5563]">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full bg-[#fbd7e1]">
                      <JourneyIcon icon={step.icon} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
