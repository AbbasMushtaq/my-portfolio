import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function CategoryIcon({ category }: { category: string }) {
  switch (category) {
    case "Frontend Development":
      return (
        <svg
          className="h-4 w-4 text-[#d4af37]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
          />
        </svg>
      );
    case "Mobile Development":
      return (
        <svg
          className="h-4 w-4 text-[#d4af37]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
          />
        </svg>
      );
    case "Programming Languages":
      return (
        <svg
          className="h-4 w-4 text-[#d4af37]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z"
          />
        </svg>
      );
    case "CMS":
      return (
        <svg
          className="h-4 w-4 text-[#d4af37]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.264.26-2.466.732-3.558"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="h-4 w-4 text-[#d4af37]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"
          />
        </svg>
      );
  }
}

export function Skills() {
  const [frontendGroup, ...otherGroups] = PORTFOLIO_DATA.skillGroups;

  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] bg-[#0d0e12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Toolkit"
          description="Technologies, languages, and tools I work with across frontend and software development."
        />

        <div className="space-y-6">
          {/* Primary Frontend Development Card */}
          {frontendGroup ? (
            <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#111216] p-6 transition-colors duration-200 hover:border-[#d4af37]/45 sm:p-8">
              <div
                aria-hidden="true"
                className="gold-hairline absolute inset-x-0 top-0 h-px"
              />
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2.5">
                  <CategoryIcon category={frontendGroup.category} />
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e6c970]">
                    {frontendGroup.category}
                  </h3>
                </div>
                <span className="rounded-md bg-[#17191f] px-2.5 py-0.5 font-mono text-xs text-[#a1a1aa]">
                  {frontendGroup.items.length}
                </span>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {frontendGroup.items.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#17191f] px-4 py-2 text-sm font-medium text-[#f4f4f6] transition-colors duration-200 hover:border-[#d4af37]/50 hover:text-[#e6c970]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#d4af37]"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Secondary Skill Categories */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.08] bg-[#111216] p-6 transition-colors duration-200 hover:border-[#d4af37]/40"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                  <div className="flex items-center gap-2">
                    <CategoryIcon category={group.category} />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e6c970]">
                      {group.category}
                    </h3>
                  </div>
                  <span className="rounded-md bg-[#17191f] px-2 py-0.5 font-mono text-xs text-[#a1a1aa]">
                    {group.items.length}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#17191f] px-3 py-1.5 text-sm font-medium text-[#f4f4f6] transition-colors duration-200 hover:border-[#d4af37]/50 hover:text-[#e6c970]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#d4af37]/80"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
