"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || menuOpen
          ? "border-[var(--border-subtle)] bg-[var(--bg-glass)] shadow-lg backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={() => setActiveId("home")}
          className="group inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-accent)] bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--accent)] transition-colors duration-200 group-hover:bg-[var(--accent-muted)]">
            {PORTFOLIO_DATA.initials}
          </span>
          <span>{PORTFOLIO_DATA.name}</span>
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
                  className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? "text-[var(--accent-soft)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-[var(--accent)]"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-accent)] hover:text-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Smooth Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <ul className="flex flex-col gap-1.5 px-4 py-4 sm:px-6">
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
                          ? "bg-[var(--accent-muted)] text-[var(--accent-soft)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
