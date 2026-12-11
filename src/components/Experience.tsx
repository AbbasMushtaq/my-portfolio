import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships"
          description="Practical web and frontend development experience gained through internships."
        />

        {/* Professional Experience Timeline */}
        <ol className="relative space-y-8 border-l border-[#d4af37]/30 pl-6 sm:pl-8">
          {PORTFOLIO_DATA.experiences.map((item) => (
            <li key={`${item.company}-${item.duration}`} className="group relative">
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border-2 border-[#d4af37] bg-[#09090b] transition-colors duration-200 group-hover:bg-[#d4af37] sm:-left-[37px]"
              />

              <article className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111216] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4af37]/45 sm:p-8">
                <div
                  aria-hidden="true"
                  className="gold-hairline absolute inset-x-0 top-0 h-px opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-block rounded-md border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#e6c970]">
                      {item.type}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f4f4f6]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#d4af37]">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-[#a1a1aa] sm:items-end sm:text-right">
                    <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#e6c970]">
                      <svg
                        className="h-3.5 w-3.5 text-[#d4af37]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                        />
                      </svg>
                      <span>{item.duration}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5">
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
                    </span>
                  </div>
                </div>

                <p className="mt-5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-[#d4d4d8] sm:text-base">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
