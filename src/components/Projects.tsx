import { SectionHeading } from "./SectionHeading";

const UPCOMING_SLOTS = [
  { label: "Project 01", status: "Coming Soon" },
  { label: "Project 02", status: "Coming Soon" },
  { label: "Project 03", status: "Coming Soon" },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] bg-[#0d0e12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Work"
          description="A dedicated showcase for upcoming software and frontend engineering projects."
        />

        {/* Featured Coming Soon Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#111216] p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="gold-hairline absolute inset-x-0 top-0 h-px"
          />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 font-mono text-xs font-medium text-[#e6c970]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
                In Preparation
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#f4f4f6]">
                Projects coming soon
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                I am currently organizing and documenting my projects to publish
                here soon, complete with source code links, technical
                breakdowns, and live demos.
              </p>
            </div>

            <a
              href="#contact"
              className="shrink-0 rounded-lg border border-[#d4af37]/40 bg-[#17191f] px-5 py-2.5 text-sm font-medium text-[#e6c970] transition-colors duration-200 hover:border-[#d4af37] hover:bg-[#d4af37]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
            >
              Request Portfolio Updates
            </a>
          </div>
        </div>

        {/* Upcoming Project Preview Slots */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {UPCOMING_SLOTS.map((slot) => (
            <div
              key={slot.label}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-[#111216]/70 p-6 transition-colors duration-200 hover:border-[#d4af37]/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#a1a1aa]">
                    {slot.label}
                  </span>
                  <span className="rounded bg-[#17191f] px-2 py-0.5 font-mono text-[11px] text-[#d4af37]">
                    {slot.status}
                  </span>
                </div>

                {/* Minimalist structural placeholder */}
                <div className="mt-5 space-y-2.5" aria-hidden="true">
                  <div className="h-4 w-3/4 rounded bg-white/[0.06]" />
                  <div className="h-3 w-full rounded bg-white/[0.04]" />
                  <div className="h-3 w-5/6 rounded bg-white/[0.04]" />
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <p className="font-mono text-xs text-[#a1a1aa]">
                  Source &amp; live demo to be added
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
