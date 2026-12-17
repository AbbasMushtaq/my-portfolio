"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => PORTFOLIO_DATA.copyrightYear
  );

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-center">
          <div>
            <p className="text-base font-semibold text-[var(--text-primary)]">
              {PORTFOLIO_DATA.name}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--accent)]">
              {PORTFOLIO_DATA.role}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6">
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--accent-soft)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            className="btn-outline-luxury group inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>Back to Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PORTFOLIO_DATA.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {PORTFOLIO_DATA.socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-[var(--accent-soft)]"
              >
                {social.label}
              </a>
            ))}
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="transition-colors duration-200 hover:text-[var(--accent-soft)]"
            >
              {PORTFOLIO_DATA.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
