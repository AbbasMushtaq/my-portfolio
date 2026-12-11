import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { about, educationHistory } = PORTFOLIO_DATA;

  return (
    <section id="about" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="About Me & Education"
          description="Software Engineering graduate focused on modern frontend and web development."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* About Me Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111216] p-7 transition-colors duration-200 hover:border-[#d4af37]/35 sm:p-8 lg:col-span-6">
            <div
              aria-hidden="true"
              className="gold-hairline absolute inset-x-0 top-0 h-px"
            />
            <span className="inline-block rounded-md border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 font-mono text-xs font-medium text-[#e6c970]">
              About Me
            </span>

            <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#f4f4f6]">
              Frontend &amp; Web Development Focus
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#d4d4d8]">
              {about.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#a1a1aa]">
              {about.practicalLearning}
            </p>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d4af37]">
                Practical Learning Stack
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {about.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-white/10 bg-[#17191f] px-3 py-1.5 text-xs font-medium text-[#f4f4f6] transition-colors duration-200 hover:border-[#d4af37]/45 hover:text-[#e6c970]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education Timeline Column */}
          <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#111216] p-7 transition-colors duration-200 hover:border-[#d4af37]/45 sm:p-8 lg:col-span-6">
            <div
              aria-hidden="true"
              className="gold-hairline absolute inset-x-0 top-0 h-px"
            />

            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded-md border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 font-mono text-xs font-medium text-[#e6c970]">
                Education
              </span>
              <svg
                className="h-5 w-5 text-[#d4af37]/75"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342"
                />
              </svg>
            </div>

            {/* Vertical Timeline */}
            <ol className="relative mt-6 space-y-6 border-l border-[#d4af37]/30 pl-6">
              {educationHistory.map((item) => (
                <li key={item.institution} className="group relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#d4af37] bg-[#09090b] transition-colors duration-200 group-hover:bg-[#d4af37]"
                  />

                  <div className="rounded-xl border border-white/[0.07] bg-[#17191f]/80 p-5 transition-colors duration-200 group-hover:border-[#d4af37]/40">
                    <p className="font-mono text-xs font-medium text-[#d4af37]">
                      {item.duration}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#f4f4f6]">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#d4d4d8]">
                      {item.credential}
                    </p>
                    {item.location ? (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                        <svg
                          className="h-3.5 w-3.5 text-[#d4af37]/80"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                          />
                        </svg>
                        <span>{item.location}</span>
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
