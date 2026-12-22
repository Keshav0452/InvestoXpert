import Image from "next/image";
import Link from "next/link";

export function ConsultationBanner() {
  return (
    <section
      id="consultation"
      className="relative w-full overflow-hidden bg-[#120d0a] py-20 sm:py-24 lg:py-28"
    >
      <Image
        src="/images/banner-consultation.jpg"
        alt="Luxury modern home interior at dusk"
        fill
        sizes="100vw"
        className="object-cover object-center scale-105 blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/35"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/90">
            YOUR JOURNEY STARTS HERE
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-[38px] lg:text-[44px] font-semibold leading-tight tracking-[-0.02em] text-white">
            Schedule a Free Consultation
          </h2>
          <p className="mt-3 text-xs sm:text-[14px] leading-relaxed text-white/80">
            A home is more than just a place, it&rsquo;s where your story
            begins. We&rsquo;re here to listen, guide, and make your dream home
            a reality, step by step.
          </p>
          <Link
            href="#faqs"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-[#e5194b] px-6 py-2.5 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#c8133f]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
