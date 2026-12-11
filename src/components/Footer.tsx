import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] py-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/[0.07] pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-semibold text-[#f4f4f6]">
              {PORTFOLIO_DATA.name}
            </p>
            <p className="mt-1 text-xs text-[#a1a1aa]">
              {PORTFOLIO_DATA.role}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6">
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-[#a1a1aa] transition-colors duration-200 hover:text-[#e6c970]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#a1a1aa] sm:flex-row sm:items-center">
          <p>
            &copy; {PORTFOLIO_DATA.copyrightYear} {PORTFOLIO_DATA.name}. All
            rights reserved.
          </p>
          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="transition-colors duration-200 hover:text-[#e6c970]"
          >
            {PORTFOLIO_DATA.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
