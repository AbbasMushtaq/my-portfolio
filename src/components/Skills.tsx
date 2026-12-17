"use client";

import {
  Code2,
  Database,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

function CategoryIcon({ category }: { category: string }) {
  switch (category) {
    case "Frontend Development":
      return <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    case "Backend & APIs":
      return <Server className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    case "Database & ORM":
      return (
        <Database className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      );
    case "AI & ML Integration":
      return (
        <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      );
    case "Programming Languages":
      return (
        <Terminal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      );
    case "Auth & Infrastructure":
      return (
        <ShieldCheck
          className="h-4 w-4 text-[var(--accent)]"
          aria-hidden="true"
        />
      );
    case "Mobile & CMS":
      return (
        <Smartphone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      );
    default:
      return <Wrench className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
  }
}

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const pillVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Skills() {
  const [frontendGroup, ...otherGroups] = PORTFOLIO_DATA.skillGroups;
  const marqueeItems = Array.from(
    new Set(PORTFOLIO_DATA.skillGroups.flatMap((g) => g.items))
  );

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical Toolkit"
            description="Technologies, languages, databases, and tools I work with across full-stack software development."
          />
        </Reveal>

        {/* Live Continuous Tech Marquee */}
        <div
          aria-hidden="true"
          className="relative mb-8 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--bg-surface)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--bg-surface)] to-transparent" />
          <div className="animate-marquee gap-4">
            {[...marqueeItems, ...marqueeItems].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {/* Primary Frontend Development Card */}
          {frontendGroup ? (
            <Reveal>
              <SpotlightCard className="border-[var(--border-accent)] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="accent-hairline absolute inset-x-0 top-0 h-px"
                />
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <CategoryIcon category={frontendGroup.category} />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-soft)]">
                      {frontendGroup.category}
                    </h3>
                  </div>
                  <span className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {frontendGroup.items.length}
                  </span>
                </div>

                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="mt-5 flex flex-wrap gap-2.5"
                >
                  {frontendGroup.items.map((skill) => (
                    <motion.li
                      key={skill}
                      variants={pillVariants}
                      whileHover={{ y: -3, scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 380, damping: 22 }}
                      className="group inline-flex cursor-default items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-accent)] hover:text-[var(--accent-soft)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-transform duration-200 group-hover:scale-125"
                      />
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </Reveal>
          ) : null}

          {/* Secondary Skill Categories */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherGroups.map((group, index) => (
              <Reveal key={group.category} delay={index * 70}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                    <div className="flex items-center gap-2">
                      <CategoryIcon category={group.category} />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft)]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-xs text-[var(--text-muted)]">
                      {group.items.length}
                    </span>
                  </div>

                  <motion.ul
                    variants={listVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {group.items.map((skill) => (
                      <motion.li
                        key={skill}
                        variants={pillVariants}
                        whileHover={{ y: -3, scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 22,
                        }}
                        className="group inline-flex cursor-default items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-accent)] hover:text-[var(--accent-soft)]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-80 transition-transform duration-200 group-hover:scale-125"
                        />
                        <span>{skill}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
