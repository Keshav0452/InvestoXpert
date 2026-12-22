interface LogoProps {
  className?: string;
  size?: "sm" | "md";
}

export function InvestoXpertLogo({ className = "", size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? 34 : 40;
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M24 4L33 13L24 22L15 13L24 4Z"
          fill="#00A8E8"
          transform="rotate(-12 24 24)"
        />
        <path
          d="M35 15L44 24L35 33L26 24L35 15Z"
          fill="#2DBE60"
          transform="rotate(-12 24 24)"
        />
        <path
          d="M24 26L33 35L24 44L15 35L24 26Z"
          fill="#F59E0B"
          transform="rotate(-12 24 24)"
        />
        <path
          d="M13 15L22 24L13 33L4 24L13 15Z"
          fill="#E5194B"
          transform="rotate(-12 24 24)"
        />
        <circle cx="24" cy="24" r="5" fill="#111111" />
      </svg>
      <div className="flex flex-col leading-none text-white">
        <span className="text-[15px] font-extrabold tracking-wide">
          INVESTO
        </span>
        <span className="text-[15px] font-extrabold tracking-wide -mt-0.5 flex items-start gap-0.5">
          XPERT
          <span className="text-[7px] font-normal opacity-80">®</span>
        </span>
        <span className="text-[7.5px] font-medium italic tracking-wide text-white/80 mt-0.5">
          Redefining Realty
        </span>
      </div>
    </div>
  );
}
