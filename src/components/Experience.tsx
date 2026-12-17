"use client";

import { Calendar, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Internships"
            description="Practical web and frontend development experience gained through internships."
          />
        </Reveal>

        {/* Animated Professional Experience Timeline */}
        <div className="relative pl-5 sm:pl-8">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-7 bottom-7 left-0 w-px origin-top bg-[var(--border-accent)]"
          />

          <ol className="space-y-8">
            {PORTFOLIO_DATA.experiences.map((item, index) => (
              <li
                key={`${item.company}-${item.duration}`}
                className="group relative"
              >
                <Reveal delay={index * 110}>
                  {/* Animated Timeline Node */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 20,
                      delay: 0.15 + index * 0.12,
                    }}
                    className="absolute -left-[25px] top-7 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)] transition-colors duration-200 group-hover:bg-[var(--accent)] sm:-left-[37px]"
                  />

                  <SpotlightCard className="p-5 sm:p-8">
                    <article>
                    <div
                      aria-hidden="true"
                      className="accent-hairline absolute inset-x-0 top-0 h-px opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                    />

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <span className="inline-block rounded-md border border-[var(--border-accent)] bg-[var(--accent-muted)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-soft)]">
                          {item.type}
                        </span>
                        <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[var(--accent)]">
                          {item.company}
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 text-xs text-[var(--text-muted)] sm:items-end sm:text-right">
                        <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[var(--accent-soft)]">
                          <Calendar
                            className="h-3.5 w-3.5 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item.duration}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-3.5 w-3.5 text-[var(--accent)] opacity-85"
                            aria-hidden="true"
                          />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 border-t border-[var(--border-subtle)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {item.description}
                    </p>
                    </article>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
