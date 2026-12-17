"use client";

import { ExternalLink, GitBranch, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

const UPCOMING_SLOTS = [
  { label: "Project 01", status: "Coming Soon" },
  { label: "Project 02", status: "Coming Soon" },
  { label: "Project 03", status: "Coming Soon" },
];

export function Projects() {
  const hasProjects = PORTFOLIO_DATA.projects.length > 0;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedProject(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Selected Work"
            description={
              hasProjects
                ? "A selection of full-stack software and web engineering projects."
                : "A dedicated showcase for upcoming full-stack software and web engineering projects."
            }
          />
        </Reveal>

        {hasProjects ? (
          <div
            className={`grid gap-6 ${
              PORTFOLIO_DATA.projects.length === 1
                ? "mx-auto max-w-3xl grid-cols-1"
                : PORTFOLIO_DATA.projects.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {PORTFOLIO_DATA.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 80}>
                <SpotlightCard className="group h-full p-6 sm:p-7">
                  <article className="flex h-full flex-col justify-between">
                    <div
                      aria-hidden="true"
                      className="accent-hairline absolute -top-6 -right-6 -left-6 h-px opacity-60 transition-opacity duration-200 group-hover:opacity-100 sm:-top-7 sm:-right-7 sm:-left-7"
                    />

                    <div>
                      {project.image ? (
                        <div
                          className={`relative mb-5 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ${
                            PORTFOLIO_DATA.projects.length <= 2
                              ? "aspect-[16/10]"
                              : "h-44"
                          }`}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes={
                              PORTFOLIO_DATA.projects.length === 1
                                ? "(max-width: 768px) 100vw, 768px"
                                : PORTFOLIO_DATA.projects.length === 2
                                  ? "(max-width: 768px) 100vw, 50vw"
                                  : "(max-width: 768px) 100vw, 33vw"
                            }
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          {project.liveUrl ? (
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-glass)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-soft)] backdrop-blur-md">
                              <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                              </span>
                              Live
                            </span>
                          ) : null}
                        </div>
                      ) : null}

                    <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.description}
                    </p>

                    {project.features && project.features.length > 0 ? (
                      <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--accent-soft)] transition-colors duration-200 group-hover:border-[var(--border-accent)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn-outline-luxury rounded-lg px-3.5 py-2 text-xs font-medium"
                    >
                      Details
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent-shine inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-luxury inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
                      >
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    ) : null}
                  </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <>
            {/* Featured Coming Soon Banner */}
            <Reveal>
              <div className="luxury-card relative overflow-hidden rounded-2xl border-[var(--border-accent)] p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="accent-hairline absolute inset-x-0 top-0 h-px"
                />
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-soft)]">
                      <Sparkles
                        className="h-3.5 w-3.5 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      In Preparation
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                      Projects coming soon
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                      I am currently organizing and documenting my projects to
                      publish here soon, complete with source code links,
                      technical breakdowns, and live demos.
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="btn-outline-luxury shrink-0 rounded-lg px-5 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    Request Portfolio Updates
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Upcoming Project Preview Slots */}
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {UPCOMING_SLOTS.map((slot, index) => (
                <Reveal key={slot.label} delay={index * 80}>
                  <div className="luxury-card flex h-full flex-col justify-between rounded-2xl border-dashed border-[var(--border-strong)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {slot.label}
                        </span>
                        <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                          {slot.status}
                        </span>
                      </div>

                      {/* Shimmering structural placeholder */}
                      <div className="mt-5 space-y-2.5" aria-hidden="true">
                        <div className="skeleton-shimmer h-4 w-3/4 rounded" />
                        <div className="skeleton-shimmer h-3 w-full rounded opacity-80" />
                        <div className="skeleton-shimmer h-3 w-5/6 rounded opacity-65" />
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        Source &amp; live demo to be added
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-lg rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <h3
                id="project-modal-title"
                className="pr-10 text-2xl font-semibold text-[var(--text-primary)]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.description}
              </p>

              {selectedProject.features && selectedProject.features.length > 0 ? (
                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <ul className="mt-5 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--accent-soft)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent-shine inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
                {selectedProject.repoUrl ? (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-luxury inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium"
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
