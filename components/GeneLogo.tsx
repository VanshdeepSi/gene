"use client";

import React, { useState } from "react";
import Image from "next/image";

interface GeneLogoProps {
  className?: string;
  size?: number;
  showWordmark?: boolean;
}

export function GeneLogo({
  className = "",
  size = 32,
  showWordmark = true,
}: GeneLogoProps) {
  const [satFailed, setSatFailed] = useState(false);
  const [geneFailed, setGeneFailed] = useState(false);

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3.5 select-none ${className}`}>
      {/* Borderless Emblems Lockup */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div
          className="relative flex items-center justify-center"
          style={{ width: size, height: size }}
          title="GENE (Genesis & Engineering of Neo Environment)"
        >
          {!geneFailed ? (
            <Image
              src="/assets/gene-logo.png"
              alt="GENE Society Logo"
              width={size}
              height={size}
              className="object-contain drop-shadow-[0_0_10px_rgba(0,229,255,0.22)]"
              onError={() => setGeneFailed(true)}
              priority
            />
          ) : (
            <svg
              width={size}
              height={size}
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M38 16C35.2 10.5 29.8 7 23.5 7C14.4 7 7 14.4 7 23.5C7 32.6 14.4 40 23.5 40C31.5 40 38.2 34.3 39.7 26.8H23.5"
                stroke="#00E5FF"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="23.5" cy="23.5" r="3" fill="#FF2A4B" />
            </svg>
          )}
        </div>

        <span className="h-4 w-px bg-white/15" aria-hidden="true" />

        <div
          className="relative flex items-center justify-center"
          style={{ width: size * 1.3, height: size }}
          title="Saturnalia '51 (2026)"
        >
          {!satFailed ? (
            <Image
              src="/assets/saturnalia51-logo.png"
              alt="Saturnalia 51 (2026) Official Logo"
              width={Math.round(size * 1.3)}
              height={size}
              className="object-contain drop-shadow-[0_0_10px_rgba(245,166,35,0.18)]"
              onError={() => setSatFailed(true)}
              priority
            />
          ) : (
            <span className="font-mono text-[10px] font-semibold text-bureau-amber uppercase">
              SAT&apos;51
            </span>
          )}
        </div>
      </div>

      {showWordmark && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-serif text-base sm:text-lg tracking-[0.04em] text-bureau-paper font-semibold leading-none">
              THE MENTALIST
            </span>
            <span className="hidden lg:inline-block font-mono text-[9px] uppercase tracking-[0.2em] text-bureau-red/90">
              DIGITAL DECEPTION
            </span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-bureau-muted leading-none mt-1 whitespace-nowrap">
            GENE × SATURNALIA &apos;51
          </span>
        </div>
      )}
    </div>
  );
}

export default GeneLogo;
