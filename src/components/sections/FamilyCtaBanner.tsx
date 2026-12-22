import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FamilyCtaBanner() {
  return (
    <section className="w-full bg-[#f0f0f0] overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 py-12 md:py-14 lg:py-0 lg:min-h-[420px]">
          {/* Left Copy */}
          <div className="md:col-span-6 lg:col-span-6 lg:py-16">
            <h2 className="text-3xl sm:text-[40px] lg:text-[46px] font-medium leading-[1.15] tracking-[-0.025em] text-[#111111]">
              Your Dream Home Is Just One Connection Away
            </h2>
            <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#374151]">
              A personalized experience, expert guidance, and the right
              opportunities, all connected to help you invest with confidence.
            </p>
            <Link
              href="#faqs"
              className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#e5194b] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#c8133f]"
            >
              <span>Connect With Us Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Family Image */}
          <div className="md:col-span-6 lg:col-span-6 py-4 lg:py-10">
            <div className="relative h-[260px] sm:h-[320px] lg:h-[360px] w-full overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/cta-family.jpg"
                alt="Smiling Indian family at home"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
