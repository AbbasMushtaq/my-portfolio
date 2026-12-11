import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProfilePortrait } from "./ProfilePortrait";

export function Hero() {
  return (
    <section
      id="home"
      className="hero-glow relative overflow-hidden border-b border-white/[0.06] pt-20 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* CSS-only subtle architectural grid */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Introduction */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Professional Availability Message */}
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/30 bg-[#111216] px-4 py-1.5 text-xs font-medium tracking-wide text-[#e6c970]">
              <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
              <span>Open to Software Engineer &amp; Frontend Developer roles</span>
            </div>

            {/* Name */}
            <h1 className="animate-fade-up animate-delay-100 mt-6 text-4xl font-semibold tracking-tight text-[#f4f4f6] sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="bg-gradient-to-r from-[#f4f4f6] via-[#f4f4f6] to-[#e6c970] bg-clip-text text-transparent">
                {PORTFOLIO_DATA.name}
              </span>
            </h1>

            {/* Professional Title */}
            <p className="animate-fade-up animate-delay-100 mt-3 font-mono text-sm font-medium tracking-wide text-[#d4af37] sm:text-base">
              Software Engineer | Frontend Developer
            </p>

            {/* Short CV-based Introduction */}
            <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
              BS Software Engineering graduate from{" "}
              <span className="font-medium text-[#f4f4f6]">PAF-IAST</span> with
              internship experience at{" "}
              <span className="font-medium text-[#f4f4f6]">
                Learning Lab Institute
              </span>{" "}
              and{" "}
              <span className="font-medium text-[#f4f4f6]">Brainex World</span>.
              Focused on building clean, responsive web interfaces using React.js,
              Next.js, TypeScript, HTML, and CSS.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="animate-fade-up animate-delay-300 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#09090b] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e6c970] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                <span>Explore My Work</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#111216] px-6 py-3 text-sm font-medium text-[#f4f4f6] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4af37]/60 hover:text-[#e6c970] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Column: Personal Photograph (below intro on mobile) */}
          <div className="animate-fade-up animate-delay-200 flex justify-center lg:col-span-5 lg:justify-end xl:col-span-4">
            <ProfilePortrait name={PORTFOLIO_DATA.name} />
          </div>
        </div>

        {/* Professional Scroll Indicator */}
        <div className="mt-16 flex justify-center sm:mt-20">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-[#a1a1aa] uppercase transition-colors duration-200 hover:text-[#e6c970] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
          >
            <span>Scroll</span>
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1 transition-colors duration-200 group-hover:border-[#d4af37]/60">
              <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-[#d4af37]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
