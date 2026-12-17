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
        <span
          className="h-px w-8 bg-[var(--accent)] opacity-75"
          aria-hidden="true"
        />
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
          {eyebrow}
        </p>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
