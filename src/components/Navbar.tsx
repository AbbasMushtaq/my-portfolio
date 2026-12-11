"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((link) =>
      link.href.replace("#", "")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090b]/95">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8"
      >
        <a
          href="#home"
          onClick={() => setActiveId("home")}
          className="group inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#f4f4f6] transition-colors duration-200 hover:text-[#e6c970] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#d4af37]/40 bg-[#111216] font-mono text-xs font-semibold text-[#d4af37] transition-colors duration-200 group-hover:border-[#d4af37] group-hover:bg-[#d4af37]/10">
            AM
          </span>
          <span>Abbas Mushtaq</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeId === id;

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActiveId(id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                    isActive
                      ? "text-[#e6c970]"
                      : "text-[#a1a1aa] hover:text-[#f4f4f6]"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-[#d4af37] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#111216] p-2 text-[#f4f4f6] transition-colors duration-200 hover:border-[#d4af37]/50 hover:text-[#e6c970] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] md:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
            aria-hidden="true"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-white/[0.08] bg-[#111216] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActiveId(id);
                      setMenuOpen(false);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-[#d4af37]/10 text-[#e6c970]"
                        : "text-[#d4d4d8] hover:bg-white/[0.04] hover:text-[#f4f4f6]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
