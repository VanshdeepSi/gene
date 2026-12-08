"use client";

import React, { useEffect, useState } from "react";
import { GeneLogo } from "./GeneLogo";
import { playKeyTick } from "@/lib/audio";

export function Loader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    "INITIALISING BUREAU TERMINAL...",
    "DECRYPTING GENOMIC CASE TELEMETRY...",
    "WELCOME, AGENT.",
  ];

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("gene_intro_shown");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasSeen === "1" || reducedMotion) {
      return;
    }

    setVisible(true);

    const step1Timer = setTimeout(() => {
      setStepIndex(1);
      playKeyTick();
    }, 550);

    const step2Timer = setTimeout(() => {
      setStepIndex(2);
      playKeyTick();
    }, 1250);

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 1850);

    const endTimer = setTimeout(() => {
      sessionStorage.setItem("gene_intro_shown", "1");
      setVisible(false);
    }, 2150);

    return () => {
      clearTimeout(step1Timer);
      clearTimeout(step2Timer);
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("gene_intro_shown", "1");
    setFading(true);
    setTimeout(() => {
      setVisible(false);
    }, 150);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bureau initialization loading screen"
      className={`fixed inset-0 z-[10000] bg-[#05070A] flex flex-col items-center justify-center p-6 transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 forensic-grid pointer-events-none opacity-30" />

      {/* Open Obsidian Loading Stage (No Outer Box) */}
      <div className="relative z-10 flex flex-col items-center max-w-md w-full py-10 px-6 text-center">
        <span aria-hidden="true" className="absolute top-0 left-0 font-mono text-xs text-white/20">+</span>
        <span aria-hidden="true" className="absolute top-0 right-0 font-mono text-xs text-white/20">+</span>
        <span aria-hidden="true" className="absolute bottom-0 left-0 font-mono text-xs text-white/20">+</span>
        <span aria-hidden="true" className="absolute bottom-0 right-0 font-mono text-xs text-white/20">+</span>

        <div className="mb-8">
          <GeneLogo size={42} showWordmark={false} />
        </div>

        {/* Hairline Progress Thread */}
        <div className="w-full bg-white/[0.08] h-px mb-7 overflow-hidden">
          <div
            className="h-full bg-bureau-teal shadow-[0_0_12px_#00E5FF] transition-all duration-500 ease-out"
            style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>

        <p className="font-mono text-xs sm:text-sm tracking-[0.24em] text-bureau-paper mb-2 uppercase min-h-[24px]">
          {steps[stepIndex]}
        </p>

        <p className="font-mono text-[10px] text-bureau-muted tracking-[0.22em] uppercase">
          SECURITY LEVEL: RESTRICTED // CLEARANCE ACTIVE
        </p>

        <button
          onClick={handleSkip}
          className="mt-10 font-mono text-[10px] text-bureau-muted hover:text-bureau-teal tracking-[0.24em] uppercase py-2 transition-colors"
        >
          [ ESC / SKIP INITIALISATION ]
        </button>
      </div>
    </div>
  );
}

export default Loader;
