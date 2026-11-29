import React from "react";

interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  activeDotIndex?: number;
  rightSlot?: React.ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  eyebrow,
  title,
  subtitle,
  activeDotIndex = 1,
  rightSlot,
}) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-4">
        {/* Section Number Badge + 3 Dots */}
        <div className="flex flex-col items-center gap-1.5 pt-0.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ddd6c8] bg-[#f2ede2] font-mono text-xs font-medium text-[#57534e] dark:border-[#2d323a] dark:bg-[#20242a] dark:text-[#9ca3af]">
            {number}
          </div>
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className={`h-1 w-1 rounded-full ${
                  dot === activeDotIndex
                    ? "bg-[#57534e] dark:bg-zinc-300"
                    : "bg-[#d6cfc2] dark:bg-zinc-600"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="mt-1 hidden h-10 w-px bg-[#e2dbcd] dark:bg-[#2a2f37] sm:block" />

        {/* Eyebrow + Title + Subtitle */}
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a18] shadow-[0_0_8px_#ff7a18]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#78716c] uppercase dark:text-[#7c828d]">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#1c1917] dark:text-[#f4f4f5] sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#57534e] dark:text-[#9ca3af] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};

export default SectionHeader;
