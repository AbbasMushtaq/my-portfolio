"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

export function About() {
  const { about, educationHistory } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="About Me & Education"
            description="Software Engineering graduate focused on full-stack web and software development."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* About Me Card */}
          <Reveal className="lg:col-span-6">
            <SpotlightCard className="h-full p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="accent-hairline absolute inset-x-0 top-0 h-px"
              />
              <span className="inline-block rounded-md border border-[var(--border-accent)] bg-[var(--accent-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-soft)]">
                About Me
              </span>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {about.heading}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {about.intro}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                {about.practicalLearning}
              </p>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  Practical Learning Stack
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {about.highlights.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -2 }}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-accent)] hover:text-[var(--accent-soft)]"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Education Timeline Column */}
          <Reveal delay={100} className="lg:col-span-6">
            <SpotlightCard className="h-full border-[var(--border-accent)] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="accent-hairline absolute inset-x-0 top-0 h-px"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-md border border-[var(--border-accent)] bg-[var(--accent-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-soft)]">
                  Education
                </span>
                <GraduationCap
                  className="h-5 w-5 text-[var(--accent)] opacity-80"
                  aria-hidden="true"
                />
              </div>

              {/* Animated Vertical Timeline */}
              <div className="relative mt-6 pl-5 sm:pl-6">
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-2 bottom-2 left-0 w-px origin-top bg-[var(--border-accent)]"
                />

                <ol className="space-y-6">
                  {educationHistory.map((item, idx) => (
                    <li key={item.institution} className="group relative">
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 20,
                          delay: 0.15 + idx * 0.15,
                        }}
                        className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg-primary)] transition-colors duration-200 group-hover:bg-[var(--accent)] sm:-left-[29px]"
                      />

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors duration-200 group-hover:border-[var(--border-accent)]">
                        <p className="font-mono text-xs font-medium text-[var(--accent)]">
                          {item.duration}
                        </p>
                        <h3 className="mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                          {item.credential}
                        </p>
                        {item.location ? (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                            <MapPin
                              className="h-3.5 w-3.5 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{item.location}</span>
                          </p>
                        ) : null}
                        {item.coursework ? (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            <span className="font-medium text-[var(--text-secondary)]">
                              Coursework:
                            </span>{" "}
                            {item.coursework}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
