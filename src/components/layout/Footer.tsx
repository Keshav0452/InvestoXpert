import Link from "next/link";
import { InvestoXpertLogo } from "@/components/ui/InvestoXpertLogo";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Bio */}
          <div className="lg:col-span-4">
            <Link href="#home" aria-label="InvestoXpert Home">
              <InvestoXpertLogo />
            </Link>
            <p className="mt-5 max-w-xs text-xs sm:text-[13px] leading-relaxed text-white/80">
              InvestoXpert is one of the fastest growing companies in the real
              estate arena offering comprehensive real estate solutions to
              fulfill myriad requirements of customers.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white">
              Contact Us
            </h3>
            <div className="mt-4 space-y-3 text-xs sm:text-[13px] leading-relaxed text-white/85">
              <p>
                C-67, 2nd Floor, Sector 63, Noida, Uttar
                <br />
                Pradesh 201301 (U.P)
              </p>
              <p>
                CALL US:{" "}
                <a
                  href="tel:+919880083870"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  9880083870
                </a>
              </p>
              <p>
                MAIL US:{" "}
                <a
                  href="mailto:info@investoxpert.com"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  info@investoxpert.com
                </a>
              </p>
            </div>
          </div>

          {/* Column 3: Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-xs sm:text-[13px] text-white/85">
              <li>
                <Link
                  href="#home"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#values"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="#why-investoxpert"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#consultation"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white">
              Resources
            </h3>
            <ul className="mt-4 space-y-3 text-xs sm:text-[13px] text-white/85">
              <li>
                <Link
                  href="#faqs"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#insights"
                  className="hover:text-[#e5194b] transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
          <p>&copy; 2026 InvestoXpert. All rights reserved.</p>
          <p>Real Estate Advisory &amp; Investment Solutions Across India</p>
        </div>
      </div>
    </footer>
  );
}
