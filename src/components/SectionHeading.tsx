interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-8 bg-[#d4af37]/70" aria-hidden="true" />
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#d4af37]">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f4f6] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#a1a1aa]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
