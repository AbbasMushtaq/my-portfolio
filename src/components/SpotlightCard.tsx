"use client";

import { MouseEvent, ReactNode, useRef } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    el.style.setProperty("--sx", `${x}px`);
    el.style.setProperty("--sy", `${y}px`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    const rotateY = (px * 7).toFixed(2);
    const rotateX = (-py * 7).toFixed(2);

    el.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "";
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`luxury-card preserve-3d group/spot relative overflow-hidden rounded-2xl will-change-transform ${className}`}
    >
      {/* Lightweight cursor-following radial sheen */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(320px circle at var(--sx, 50%) var(--sy, 0%), var(--glow-color), transparent 70%)",
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
