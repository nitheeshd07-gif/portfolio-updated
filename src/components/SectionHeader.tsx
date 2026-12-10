interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2.5 font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#E62429] tabular-nums">
        {number}
      </p>
      <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#B8B8B8]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
