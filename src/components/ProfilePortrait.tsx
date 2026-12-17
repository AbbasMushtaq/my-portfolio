"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { MouseEvent, useRef, useState } from "react";

interface ProfilePortraitProps {
  name: string;
  initials: string;
  imageSrc: string;
}

export function ProfilePortrait({
  name,
  initials,
  imageSrc,
}: ProfilePortraitProps) {
  const [hasError, setHasError] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg)`;
  }

  function handleMouseLeave() {
    const el = stageRef.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 16, rotateY: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className="relative flex items-center justify-center"
    >
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="preserve-3d relative flex items-center justify-center transition-transform duration-300 ease-out"
      >
        <div className="animate-portrait-float preserve-3d relative flex items-center justify-center">
          {/* 3D Tilted Gyroscope Orbit Ring */}
          <div
            aria-hidden="true"
            className="animate-orbit-3d pointer-events-none absolute -inset-8 rounded-full border border-[var(--accent)] opacity-40 sm:-inset-10"
          />

          {/* Outer counter-rotating orbital ring */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(12px)" }}
            className="animate-ring-spin-reverse pointer-events-none absolute -inset-5 rounded-full border border-dotted border-[var(--border-accent)] opacity-45 sm:-inset-6"
          />

          {/* Slowly orbiting dashed ring */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(20px)" }}
            className="animate-ring-spin pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[var(--border-accent)] opacity-70 sm:-inset-3.5"
          />

          {/* Subtle pulsing inner ring */}
          <div
            aria-hidden="true"
            className="animate-ring-pulse pointer-events-none absolute -inset-1.5 rounded-full border border-[var(--border-accent)] sm:-inset-2"
          />

          {/* Portrait container with subtle accent border and glow */}
          <div
            style={{
              boxShadow: "var(--shadow-card)",
              transform: "translateZ(28px)",
            }}
            className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-[var(--border-accent)] bg-[var(--bg-surface)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)] sm:h-72 sm:w-72 lg:h-80 lg:w-80"
          >
            {hasError ? (
              <div
                role="img"
                aria-label={`${name} portrait placeholder`}
                className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-surface)] text-center"
              >
                <span className="font-mono text-3xl font-semibold tracking-wider text-[var(--accent)]">
                  {initials}
                </span>
                <span className="mt-2 text-xs text-[var(--text-muted)]">
                  {name}
                </span>
              </div>
            ) : (
              <Image
                src={imageSrc}
                alt={`Portrait of ${name}`}
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 320px"
                className="object-cover object-top"
                onError={() => setHasError(true)}
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
