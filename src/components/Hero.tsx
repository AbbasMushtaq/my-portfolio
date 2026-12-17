"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProfilePortrait } from "./ProfilePortrait";

const ROTATING_TITLES = [
  PORTFOLIO_DATA.role,
  "Full-Stack Next.js Developer",
  "TypeScript & Python Engineer",
];

const HERO_PILLS = [
  "Next.js 16",
  "TypeScript",
  "FastAPI",
  "PostgreSQL",
  "Gemini AI",
];

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % ROTATING_TITLES.length);
    }, 3400);

    return () => window.clearInterval(interval);
  }, []);

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Live drifting aurora lighting + interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="hero-glow animate-aurora pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(440px circle at var(--mx, 50%) var(--my, 35%), var(--glow-color), transparent 70%)",
        }}
        className="pointer-events-none absolute inset-0 hidden opacity-90 transition-opacity duration-300 lg:block"
      />
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0"
      />

      {/* Low-density CSS-only decorative motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="animate-mote absolute top-[16%] left-[10%] h-1 w-1 rounded-full bg-[var(--accent-soft)]" />
        <span
          className="animate-mote absolute top-[28%] right-[14%] h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          style={{ animationDelay: "1.2s" }}
        />
        <span
          className="animate-mote absolute bottom-[30%] left-[22%] h-1 w-1 rounded-full bg-[var(--accent)]"
          style={{ animationDelay: "2.4s" }}
        />
        <span
          className="animate-mote absolute bottom-[22%] right-[26%] h-1 w-1 rounded-full bg-[var(--accent-soft)]"
          style={{ animationDelay: "3.6s" }}
        />
        <span
          className="animate-mote absolute top-[52%] left-[48%] h-1 w-1 rounded-full bg-[var(--accent)]"
          style={{ animationDelay: "4.5s" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Introduction with subtle scroll parallax */}
          <motion.div
            style={{ y: textParallaxY }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--accent-soft)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span>{PORTFOLIO_DATA.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, var(--text-primary), var(--accent-soft), var(--accent), var(--text-primary))",
                }}
                className="animate-accent-shimmer bg-clip-text text-transparent"
              >
                {PORTFOLIO_DATA.name}
              </span>
            </motion.h1>

            {/* Rotating Professional Title */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 h-7 overflow-hidden font-mono text-sm font-medium tracking-wide text-[var(--accent)] sm:text-base"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={ROTATING_TITLES[titleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ROTATING_TITLES[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Short CV-based Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
            >
              {PORTFOLIO_DATA.shortIntro}
            </motion.p>

            {/* Gentle floating core stack pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {HERO_PILLS.map((pill, idx) => (
                <span
                  key={pill}
                  style={{ animationDelay: `${idx * 0.45}s` }}
                  className="animate-float-slow rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {pill}
                </span>
              ))}
            </motion.div>

            {/* Interactive CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-9 sm:gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="btn-accent-shine group inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[420px]:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="btn-outline-luxury inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[420px]:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </motion.a>

              {PORTFOLIO_DATA.cvPath ? (
                <motion.a
                  href={PORTFOLIO_DATA.cvPath}
                  download={PORTFOLIO_DATA.cvFileName}
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="btn-outline-luxury inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[420px]:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </motion.a>
              ) : null}
            </motion.div>

            {/* Optional Social Links */}
            {PORTFOLIO_DATA.socialLinks.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                {PORTFOLIO_DATA.socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-luxury rounded-md px-3 py-1.5 text-xs font-medium"
                  >
                    {social.label}
                  </a>
                ))}
              </motion.div>
            ) : null}
          </motion.div>

          {/* Right Column: Personal Photograph with subtle scroll parallax */}
          <motion.div
            style={{ y: portraitParallaxY }}
            className="flex justify-center lg:col-span-5 lg:justify-end xl:col-span-4"
          >
            <ProfilePortrait
              name={PORTFOLIO_DATA.name}
              initials={PORTFOLIO_DATA.initials}
              imageSrc={PORTFOLIO_DATA.profileImage}
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-16 flex justify-center sm:mt-20"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-[var(--text-muted)] uppercase transition-colors duration-200 hover:text-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span>Scroll</span>
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-[var(--border-strong)] p-1 transition-colors duration-200 group-hover:border-[var(--border-accent)]">
              <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-[var(--accent)]" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
