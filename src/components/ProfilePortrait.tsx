"use client";

import Image from "next/image";
import { useState } from "react";

interface ProfilePortraitProps {
  name: string;
}

export function ProfilePortrait({ name }: ProfilePortraitProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle CSS-only decorative outer ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full border border-[#d4af37]/20"
      />

      {/* Portrait container with subtle gold border and glow */}
      <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-[#d4af37]/50 bg-[#111216] shadow-[0_0_45px_-12px_rgba(212,175,55,0.35)] transition-transform duration-300 hover:scale-[1.01] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
        {hasError ? (
          <div
            role="img"
            aria-label={`${name} portrait placeholder`}
            className="flex h-full w-full flex-col items-center justify-center bg-[#111216] text-center"
          >
            <span className="font-mono text-3xl font-semibold tracking-wider text-[#d4af37]">
              AM
            </span>
            <span className="mt-2 text-xs text-[#a1a1aa]">{name}</span>
          </div>
        ) : (
          <Image
            src="/profile.jpeg"
            alt={`Portrait of ${name}`}
            fill
            priority
            sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
            className="object-cover object-top"
            onError={() => setHasError(true)}
          />
        )}
      </div>
    </div>
  );
}
