interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "split" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className = "",
}: SectionHeaderProps) {
  if (align === "split") {
    return (
      <div
        className={`flex flex-col gap-3 md:flex-row md:items-end md:justify-between ${className}`}
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e5194b]">
            {eyebrow}
          </p>
          <h2
            className={`mt-1.5 text-2xl sm:text-[28px] lg:text-[32px] font-semibold leading-tight tracking-[-0.02em] ${
              light ? "text-white" : "text-[#111111]"
            }`}
          >
            {title}
          </h2>
        </div>
        {subtitle && (
          <p
            className={`max-w-md text-xs sm:text-[13px] leading-relaxed ${
              light ? "text-white/75" : "text-[#6b7280]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`${align === "center" ? "text-center mx-auto max-w-2xl" : ""} ${className}`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e5194b]">
        {eyebrow}
      </p>
      <h2
        className={`mt-1.5 text-2xl sm:text-[28px] lg:text-[32px] font-semibold leading-tight tracking-[-0.02em] ${
          light ? "text-white" : "text-[#111111]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 max-w-xl text-xs sm:text-[13px] leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/75" : "text-[#6b7280]"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
