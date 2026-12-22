"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calendar, HelpCircle, Minus, Phone, Plus } from "lucide-react";
import type { FaqItem } from "@/types/homepage";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faqs" className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        {/* Top Consultation Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center py-4 lg:pr-8">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="block h-[1px] w-6 bg-[#e5194b]/60"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e5194b]">
                FREQUENTLY ASKED QUESTIONS
              </p>
            </div>

            <h2 className="mt-4 text-3xl sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] tracking-[-0.03em] text-[#111111]">
              Every Great Investment Starts With{" "}
              <span className="text-[#e5194b]">A Conversation</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#4b5563]">
              Whether you&rsquo;re buying your first home or expanding your
              portfolio, connect with our advisors to discover opportunities
              aligned with your goals.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="#consultation"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#e5194b] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#c8133f]"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Schedule a Free Consultation</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <a
                href="tel:+919880083870"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#8b8b8b] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#6b7280]"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Talk to an Investment Advisor</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-[260px] sm:h-[320px] lg:h-full lg:min-h-[340px] w-full overflow-hidden rounded-sm">
              <Image
                src="/images/faq-consultation.jpg"
                alt="InvestoXpert advisors consulting with clients"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/45"
              />
            </div>
          </div>
        </div>

        {/* Bottom FAQ Accordion Card */}
        <div className="mt-6 rounded-md bg-[#f8f8f8] px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Help Prompt */}
            <div className="lg:col-span-4 flex items-center gap-5 lg:border-r lg:border-gray-300 lg:pr-8">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-full border-[4px] border-[#e5194b] text-[#e5194b]">
                <HelpCircle className="h-12 w-12 stroke-[1.6]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#111111]">
                  Still have questions?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                  Explore answers to some of the most common queries from
                  investors like you.
                </p>
                <Link
                  href="#consultation"
                  className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold text-[#e5194b] hover:underline"
                >
                  <span>VIEW ALL FAQs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Accordion List */}
            <div className="lg:col-span-8 divide-y divide-gray-200">
              {faqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-3.5 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-[15px] font-medium text-[#1f2937] group-hover:text-[#e5194b] transition-colors">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-[#e5194b]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-4 pr-8 text-xs sm:text-[13px] leading-relaxed text-[#4b5563]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
