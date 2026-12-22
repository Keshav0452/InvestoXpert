"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, X } from "lucide-react";
import type { VideoTestimonial } from "@/types/homepage";

interface VideoTestimonialsProps {
  testimonials: VideoTestimonial[];
}

export function VideoTestimonials({ testimonials }: VideoTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const active = testimonials[activeIndex];
  const sideCards = testimonials.filter((_, idx) => idx !== activeIndex).slice(0, 3);

  return (
    <section
      id="testimonials"
      className="w-full bg-[#0d1110] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/80">
              VIDEO TESTIMONIALS
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-[34px] font-normal leading-[1.16] tracking-[-0.02em] text-white">
              Their Stories
              <br />
              Say It Best
            </h2>
            <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-white/70 max-w-xs">
              Hear from the families and investors who trusted us with one of
              life&rsquo;s most important decisions.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-6 inline-flex items-center gap-3 text-xs sm:text-[13px] font-medium text-white hover:text-[#e5194b] transition-colors cursor-pointer"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/25">
                <Play className="h-3.5 w-3.5 fill-white text-white ml-0.5" />
              </span>
              <span>Watch All Stories</span>
            </button>
          </div>

          {/* Center Featured Video Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#121716] shadow-2xl">
              <div className="relative h-[230px] sm:h-[290px] w-full overflow-hidden">
                <Image
                  src={active.image}
                  alt={`${active.name} testimonial`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/25"
                />
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  aria-label={`Play story from ${active.name}`}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-white/25 backdrop-blur-md transition-transform hover:scale-110 cursor-pointer"
                >
                  <Play className="h-5 w-5 fill-white text-white ml-0.5" />
                </button>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs sm:text-[13px] leading-relaxed text-white/90">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <div className="mt-4">
                  <p className="text-xs font-semibold text-white">
                    — {active.name},
                  </p>
                  <p className="text-[11px] italic text-white/65">
                    {active.role}, {active.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show testimonial from ${t.name}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-5 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Selectable Thumbnails */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            {sideCards.map((item) => {
              const targetIdx = testimonials.findIndex((t) => t.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(targetIdx)}
                  className="group flex items-center gap-3.5 rounded-lg border border-white/15 bg-[#121716] p-2.5 text-left transition-colors hover:border-[#e5194b]/70 hover:bg-[#1a201f] cursor-pointer"
                >
                  <div className="relative h-[74px] w-[104px] shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="104px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/30 backdrop-blur-sm border border-white/60">
                      <Play className="h-2.5 w-2.5 fill-white text-white ml-0.5" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-white truncate">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[11px] text-white/70">
                      InvestoXpert in{" "}
                      <span className="font-medium text-[#e5194b]">
                        {item.city}
                      </span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightweight Video Story Preview Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Story from ${active.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#111514] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#e5194b] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-[280px] sm:h-[340px] w-full">
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#e5194b] px-4 py-1.5 text-xs font-semibold text-white">
                  <Play className="h-3.5 w-3.5 fill-white" />
                  Demo Video Preview ({active.duration})
                </span>
                <p className="mt-4 max-w-md text-sm text-white/95">
                  &ldquo;{active.quote}&rdquo;
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between px-5 py-4 text-xs text-white/75">
              <span>
                <strong className="text-white">{active.name}</strong> —{" "}
                {active.role}, {active.city}
              </span>
              <span>Plug in YouTube / MP4 embed URL here</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
