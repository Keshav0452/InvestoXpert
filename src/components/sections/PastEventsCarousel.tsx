"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Users } from "lucide-react";
import type { EventItem } from "@/types/homepage";

interface PastEventsCarouselProps {
  events: EventItem[];
}

export function PastEventsCarousel({ events }: PastEventsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const isAtEnd =
      container.scrollLeft + container.clientWidth >=
      container.scrollWidth - 20;
    if (isAtEnd) {
      container.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      container.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section id="events" className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e5194b]">
              PAST EVENTS
            </p>
            <h2 className="mt-2 text-2xl sm:text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#111111]">
              Meet, Learn &amp; Grow Together
            </h2>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#6b7280]">
              We bring homebuyers, investors, and experts together through
              events that help you learn, connect, and make better property
              decisions.
            </p>
            <Link
              href="#consultation"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#e5194b] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#c8133f]"
            >
              <span>View All Events</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Right Carousel Track */}
          <div className="relative lg:col-span-9 flex items-center gap-4">
            <div
              ref={scrollRef}
              className="flex flex-1 gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
            >
              {events.map((event) => (
                <article
                  key={event.id}
                  className={`group relative h-[220px] sm:h-[235px] shrink-0 snap-start overflow-hidden rounded-xl shadow-md ${
                    event.isWide
                      ? "w-[280px] sm:w-[320px]"
                      : "w-[200px] sm:w-[190px]"
                  }`}
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <h3 className="text-[11px] font-bold uppercase tracking-wide leading-snug">
                      {event.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] text-white/80">
                      {event.city}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[10px] text-white/85">
                      <Users className="h-3 w-3 shrink-0" />
                      <span>{event.attendees}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Scroll events right"
              className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e5194b] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#c8133f] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
