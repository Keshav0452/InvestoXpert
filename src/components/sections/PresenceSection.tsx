import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Clock,
  Handshake,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { OfficeLocation, PresenceStat } from "@/types/homepage";

interface PresenceSectionProps {
  offices: OfficeLocation[];
  stats: PresenceStat[];
}

function StatIcon({ icon }: { icon: PresenceStat["icon"] }) {
  switch (icon) {
    case "building":
      return <Building2 className="h-8 w-8 sm:h-9 sm:w-9 text-white" />;
    case "users":
      return <Users className="h-8 w-8 sm:h-9 sm:w-9 text-white" />;
    case "handshake":
      return <Handshake className="h-8 w-8 sm:h-9 sm:w-9 text-white" />;
    case "pin":
      return <MapPin className="h-8 w-8 sm:h-9 sm:w-9 text-white" />;
  }
}

export function PresenceSection({ offices, stats }: PresenceSectionProps) {
  return (
    <section
      id="presence"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="OUR PRESENCE"
          title="Across Cities. United by Expertise."
          subtitle="Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you."
          align="split"
        />

        {/* 4x2 Office Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <article
              key={office.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white card-shadow transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-[155px] w-full overflow-hidden">
                <Image
                  src={office.image}
                  alt={`${office.city} office`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-[#e5194b] px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
                  {office.type}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[15px] font-semibold text-[#111111]">
                  {office.city}
                </h3>

                <ul className="mt-3 flex-1 space-y-2 text-[10.5px] leading-snug text-[#6b7280]">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <span>{office.address}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <span>{office.hours}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <a
                      href={`tel:${office.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#e5194b] transition-colors"
                    >
                      {office.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <a
                      href={`mailto:${office.email}`}
                      className="truncate hover:text-[#e5194b] transition-colors"
                    >
                      {office.email}
                    </a>
                  </li>
                </ul>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-gray-200 bg-white px-2 py-2 text-[10px] font-medium text-[#111111] transition-colors hover:border-[#e5194b] hover:text-[#e5194b]"
                  >
                    <span>View On Maps</span>
                    <MapPin className="h-3 w-3 shrink-0" />
                  </a>
                  <Link
                    href="#consultation"
                    className="inline-flex items-center justify-center rounded-md bg-[#e5194b] px-2 py-2 text-[10px] font-semibold text-white transition-colors hover:bg-[#c8133f]"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dark Maroon Gradient Stats Bar */}
        <div className="mt-8 stats-gradient rounded-2xl px-6 py-7 sm:px-10 sm:py-8 shadow-xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/25">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center gap-4 lg:justify-center lg:px-6"
              >
                <div className="shrink-0 opacity-95">
                  <StatIcon icon={stat.icon} />
                </div>
                <div className="text-white">
                  {stat.value ? (
                    <>
                      <p className="text-2xl sm:text-[28px] font-semibold leading-none tracking-tight">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-white/95">
                        {stat.title}
                      </p>
                      <p className="text-[10.5px] text-white/70">
                        {stat.subtitle}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-white">
                        {stat.title}
                      </p>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-white/75 max-w-[160px]">
                        {stat.subtitle}
                      </p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
