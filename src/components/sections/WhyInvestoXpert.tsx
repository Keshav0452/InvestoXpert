import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { WhyFeature } from "@/types/homepage";

interface WhyInvestoXpertProps {
  features: WhyFeature[];
}

const TONE_CLASSES: Record<WhyFeature["tone"], string> = {
  pink: "bg-[#fde7ed] text-[#e5194b]",
  green: "bg-[#e3fbe9] text-[#16a34a]",
  blue: "bg-[#e0f2fe] text-[#0284c7]",
  amber: "bg-[#fef3c7] text-[#d97706]",
};

function FeatureIcon({ icon }: { icon: WhyFeature["icon"] }) {
  switch (icon) {
    case "shield":
      return <ShieldCheck className="h-5 w-5" />;
    case "rupee":
      return <IndianRupee className="h-5 w-5" />;
    case "chart":
      return <TrendingUp className="h-5 w-5" />;
    case "handshake":
      return <Handshake className="h-5 w-5" />;
  }
}

export function WhyInvestoXpert({ features }: WhyInvestoXpertProps) {
  return (
    <section
      id="why-investoxpert"
      className="w-full bg-[#f6f4f3] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Intro Column */}
          <div className="lg:col-span-4 xl:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e5194b]">
              WHY INVESTOXPERT
            </p>
            <h2 className="mt-2 text-2xl sm:text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#111111]">
              Why Thousands Trust InvestoXpert
            </h2>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#6b7280]">
              Backed by market expertise, trusted partnerships, and a
              client-first approach, we help investors make informed real estate
              decisions with confidence.
            </p>
            <Link
              href="#values"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:text-[#e5194b] transition-colors"
            >
              Know more about us
              <ArrowRight className="h-3.5 w-3.5 text-[#e5194b]" />
            </Link>
          </div>

          {/* Right 4 Value Cards */}
          <div className="lg:col-span-8 xl:col-span-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col rounded-xl bg-white p-5 sm:p-6 card-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${TONE_CLASSES[feature.tone]}`}
                >
                  <FeatureIcon icon={feature.icon} />
                </div>
                <h3 className="mt-4 text-[14px] font-semibold text-[#111111]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6b7280]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
