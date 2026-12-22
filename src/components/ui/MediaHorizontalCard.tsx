import Image from "next/image";
import Link from "next/link";
import type { MediaStory } from "@/types/homepage";

interface MediaHorizontalCardProps {
  story: MediaStory;
  compactBadge?: boolean;
}

function SourceBadge({
  source,
  style,
}: {
  source: string;
  style: MediaStory["sourceStyle"];
}) {
  if (style === "uni") {
    return (
      <span className="text-[10px] font-black tracking-tight text-[#d97706] bg-amber-50 px-1.5 py-0.5 rounded">
        UNI
      </span>
    );
  }
  if (style === "outlook") {
    return (
      <span className="text-[11px] font-extrabold italic text-[#dc2626]">
        Outlook
      </span>
    );
  }
  if (style === "news18") {
    return (
      <span className="text-[9px] font-black bg-[#1d4ed8] text-white px-1.5 py-0.5 rounded">
        NEWS18
      </span>
    );
  }
  if (style === "times") {
    return (
      <span className="text-[9px] font-bold tracking-wide text-[#111111]">
        TIMES<span className="text-[#dc2626]">PROPERTY</span>
      </span>
    );
  }
  return (
    <span className="text-[11px] font-semibold text-[#111111]">{source}</span>
  );
}

export function MediaHorizontalCard({ story }: MediaHorizontalCardProps) {
  return (
    <article className="group flex flex-col sm:flex-row gap-4 rounded-xl border border-gray-100 bg-white p-3.5 sm:p-4 card-shadow transition-transform duration-200 hover:-translate-y-0.5">
      {/* Left Thumbnail */}
      <div className="relative h-[180px] sm:h-[168px] sm:w-[44%] shrink-0 overflow-hidden rounded-lg bg-[#111827]">
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 24vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {story.headlineOverlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20 p-3 flex flex-col justify-end">
            <span className="w-fit rounded bg-[#e5194b] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white">
              {story.subOverlay ?? "Featured News"}
            </span>
            <p className="mt-1 text-[11px] font-semibold leading-snug text-white line-clamp-2">
              {story.headlineOverlay}
            </p>
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="flex flex-1 flex-col justify-between py-0.5">
        <div>
          <span className="inline-flex rounded-md bg-[#e5194b] px-3 py-1 text-[10px] font-semibold text-white">
            {story.badge}
          </span>
          <h3 className="mt-3 text-[15px] sm:text-[16px] font-semibold leading-snug text-[#111111] line-clamp-2">
            {story.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#6b7280] line-clamp-3">
            {story.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between pt-2">
          <Link
            href="#consultation"
            className="text-[11px] font-medium text-[#6b7280] hover:text-[#e5194b] transition-colors"
          >
            Read more...
          </Link>
          <SourceBadge source={story.source} style={story.sourceStyle} />
        </div>
      </div>
    </article>
  );
}
