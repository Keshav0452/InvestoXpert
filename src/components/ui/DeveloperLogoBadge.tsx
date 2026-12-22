export function DeveloperStripLogo({ id }: { id: string }) {
  switch (id) {
    case "palm-olympia":
      return (
        <div className="flex items-center gap-1.5 select-none">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#b49043]">
            <div className="h-9 w-[1.5px] bg-[#b49043]" />
          </div>
          <div className="leading-none">
            <p className="text-[11px] font-bold tracking-tight text-[#111111]">
              Palm
            </p>
            <p className="text-[11px] font-bold tracking-tight text-[#111111]">
              Olympia
            </p>
          </div>
        </div>
      );
    case "m3m":
      return (
        <div className="flex flex-col items-center leading-none select-none">
          <span className="text-[22px] font-black tracking-tighter">
            <span className="text-[#56b847]">M</span>
            <span className="text-[#1f6fb2]">3</span>
            <span className="text-[#0e4d92]">M</span>
          </span>
          <span className="text-[6.5px] font-semibold uppercase tracking-wide text-[#1f6fb2]">
            Our Expertise. Your Joy.
          </span>
        </div>
      );
    case "lodha":
      return (
        <span className="text-[17px] font-bold tracking-[0.22em] text-[#111111] select-none">
          LODHA
        </span>
      );
    case "dlf":
      return (
        <div className="flex items-center gap-1 select-none">
          <span className="text-[20px] font-black italic tracking-tight text-[#111111]">
            DLF
          </span>
          <svg
            width="20"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            aria-hidden="true"
          >
            <polygon points="10,1 19,17 1,17" fill="#111111" />
            <polygon points="10,7 14,15 6,15" fill="#ffffff" opacity="0.28" />
          </svg>
        </div>
      );
    case "sobha":
      return (
        <div className="flex flex-col items-center leading-none select-none">
          <span className="text-[18px] font-serif tracking-[0.16em] text-[#111111]">
            SOBHA
          </span>
          <span className="text-[7px] font-semibold tracking-[0.3em] text-[#4b5563] mt-0.5">
            REALTY
          </span>
        </div>
      );
    case "omaxe":
      return (
        <div className="flex flex-col items-center leading-none select-none">
          <div className="flex items-center gap-0.5">
            <span className="bg-[#e11d48] px-1 py-0.5 text-[10px] font-bold text-white">
              O
            </span>
            <span className="bg-[#0284c7] px-2 py-0.5 text-[11px] font-extrabold tracking-widest text-white">
              OMAXE
            </span>
          </div>
          <span className="text-[6.5px] italic text-[#4b5563] mt-0.5">
            Turning dreams into reality
          </span>
        </div>
      );
    case "emaar":
    default:
      return (
        <div className="flex flex-col items-center leading-none select-none">
          <span className="text-[17px] font-serif tracking-[0.14em] text-[#111111]">
            EMAAR
          </span>
          <span className="text-[7px] tracking-[0.28em] text-[#4b5563] mt-0.5">
            INDIA
          </span>
        </div>
      );
  }
}

export function CardDeveloperChip({
  developer,
}: {
  developer: "adani" | "ace" | "m3m" | "emaar";
}) {
  if (developer === "adani") {
    return (
      <span className="inline-flex items-center rounded bg-white/95 px-2.5 py-1 text-[12px] font-bold tracking-tight text-[#4c1d95] shadow-sm">
        adani
      </span>
    );
  }
  if (developer === "ace") {
    return (
      <span className="inline-flex items-center rounded bg-white/95 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#111111] shadow-sm">
        <span className="text-[#e5194b] mr-0.5">▲</span>ACE
      </span>
    );
  }
  if (developer === "emaar") {
    return (
      <span className="inline-flex items-center rounded bg-white/95 px-2.5 py-1 text-[10px] font-serif font-bold tracking-[0.14em] text-[#111111] shadow-sm">
        EMAAR
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded bg-white/95 px-2 py-1 text-[11px] font-black tracking-tight shadow-sm">
      <span className="text-[#56b847]">M</span>
      <span className="text-[#1f6fb2]">3</span>
      <span className="text-[#0e4d92]">M</span>
    </span>
  );
}
