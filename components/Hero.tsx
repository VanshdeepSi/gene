"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HelixCanvas } from "./HelixCanvas";
import { PortalCorridor } from "./Door";
import { playKeyTick } from "@/lib/audio";
import { EVENT_DETAILS } from "@/data/events";

export function Hero() {
  const terminalHeadline =
    "THINK LIKE A DETECTIVE. INVESTIGATE LIKE A HACKER. SOLVE LIKE A MENTALIST.";
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setTypedLength(terminalHeadline.length);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index++;
      setTypedLength(index);
      playKeyTick();
      if (index >= terminalHeadline.length) {
        clearInterval(interval);
      }
    }, 34);

    return () => clearInterval(interval);
  }, [terminalHeadline]);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-transparent">
      {/* 1. Interactive Bio-Server Breach & Double Helix Canvas */}
      <HelixCanvas />

      {/* 2. Subtle Forensic Scanning Sweeper */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-bureau-teal/35 to-transparent animate-scan-line pointer-events-none z-10" />

      {/* 3. Ambient Asymmetric Depth Radial Light */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-32 w-[620px] h-[620px] rounded-full pointer-events-none z-10 opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, rgba(255, 42, 75, 0.03) 45%, transparent 72%)",
        }}
      />

      {/* 4. Hidden UV Ink Annotations Layer (Revealed dynamically inside UV Magnifying Lens) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none z-20 select-none overflow-hidden"
        style={{
          clipPath: "circle(135px at var(--cursor-x, -500px) var(--cursor-y, -500px))",
        }}
      >
        {/* Subtle UV fluorescence halo */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(135px circle at var(--cursor-x, -500px) var(--cursor-y, -500px), rgba(0, 229, 255, 0.08), rgba(255, 42, 75, 0.04) 55%, transparent 80%)",
          }}
        />
        <div className="w-full h-full relative">
          <div className="absolute top-[19%] left-[7%] font-mono text-[11px] uppercase tracking-[0.26em] text-bureau-teal drop-shadow-[0_0_12px_rgba(0,229,255,0.65)]">
            + UV_TRACE // CORRIDOR MAC: A4:83:E7:91:2C:04
          </div>
          <div className="absolute top-[33%] right-[9%] font-mono text-[11px] uppercase tracking-[0.24em] text-bureau-red drop-shadow-[0_0_12px_rgba(255,42,75,0.65)]">
            + ANOMALY 01:48 AM // INTERNAL KEY ESCALATION
          </div>
          <div className="absolute top-[52%] left-[52%] font-mono text-[11px] uppercase tracking-[0.22em] text-bureau-amber drop-shadow-[0_0_10px_rgba(245,166,35,0.55)]">
            + CODON MOTIF // AUG → UAA [MVAYCRYPT]
          </div>
          <div className="absolute top-[46%] left-[12%] font-mono text-[10px] uppercase tracking-[0.24em] text-bureau-paper/90">
            + AUDIT DIRECTIVE: TRUST NOTHING. VERIFY HASHES.
          </div>
        </div>
      </div>

      {/* 5. Main Editorial Composition */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10">
        {/* De-Boxed Borderless Presenter Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-10 sm:mb-12"
        >
          <div className="flex items-center gap-2.5">
            <Image
              src="/assets/saturnalia51-logo.png"
              alt="Saturnalia 51 (2026) - The Ascension of Legacy"
              width={40}
              height={32}
              className="object-contain opacity-95"
              priority
            />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-bureau-amber/90 uppercase font-medium">
              SATURNALIA &apos;51
            </span>
          </div>

          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

          <div className="flex items-center gap-2.5">
            <Image
              src="/assets/gene-logo.png"
              alt="GENE Society Logo"
              width={30}
              height={30}
              className="object-contain opacity-95"
              priority
            />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-bureau-teal uppercase font-medium">
              GENE SOCIETY
            </span>
          </div>

          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <Image
              src="/assets/thapar-logo.png"
              alt="Thapar Institute of Engineering and Technology"
              width={22}
              height={22}
              className="object-contain opacity-90"
            />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-bureau-muted uppercase">
              TIET PATIALA
            </span>
          </div>
        </motion.div>

        {/* Left Asymmetric Editorial Block */}
        <div className="max-w-3xl">
          {/* Monospace Typing Tagline */}
          <div className="min-h-7 mb-4 flex items-center">
            <p className="font-mono text-[11px] sm:text-xs text-bureau-teal tracking-[0.22em] uppercase leading-relaxed">
              {terminalHeadline.slice(0, typedLength)}
              {typedLength < terminalHeadline.length && (
                <span className="inline-block w-1.5 h-3.5 bg-bureau-teal ml-1.5 align-middle animate-pulse" />
              )}
            </p>
          </div>

          {/* Dramatic High-Contrast Noir Serif Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7"
          >
            <h1 className="font-serif text-[3.4rem] sm:text-[5.5rem] md:text-[7.2rem] lg:text-[8.2rem] font-semibold tracking-[-0.03em] text-bureau-paper ink-bleed select-none leading-[0.9] break-words">
              THE MENTALIST
            </h1>

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono text-base sm:text-xl md:text-2xl text-bureau-red font-semibold tracking-[0.28em] uppercase drop-shadow-[0_0_16px_rgba(255,42,75,0.4)]">
                DIGITAL DECEPTION
              </span>
              <span className="hidden sm:inline-block h-4 w-px bg-white/15" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-bureau-muted">
                + INCIDENT #2026-SAT51
              </span>
            </div>
          </motion.div>

          {/* Clean Readable Editorial Briefing (No Monospace Wall) */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-base sm:text-[1.0625rem] text-bureau-paper-dark/90 leading-[1.72] max-w-2xl mb-12"
          >
            At <span className="text-bureau-paper font-medium font-mono text-sm">01:48 AM</span> inside the Asterion Bio-Computational Lab, valid internal credentials bypassed telemetry to extract <span className="text-bureau-teal font-mono text-sm">PELAGOS_V4.weights</span>—a synthetic enzyme weights model built to degrade microplastics. Student investigative squads must dissect live breach logs, break genomic EXIF ciphers, and cross-examine suspect timelines to unmask the mastermind.
          </motion.p>
        </div>

        {/* Unboxed Full-Width Dossier Metadata Ledger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="relative"
        >
          <div className="hairline-h w-full" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            <div className="py-5 pr-4 sm:pr-6">
              <div className="font-serif text-xl sm:text-2xl text-bureau-paper font-semibold tracking-tight">
                23 NOV 2026
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted mt-1">
                INCIDENT DATE
              </div>
            </div>

            <div className="py-5 pl-4 sm:px-6">
              <div className="font-serif text-xl sm:text-2xl text-bureau-teal font-semibold tracking-tight">
                3–5 PER TEAM
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted mt-1">
                SQUAD MATRIX
              </div>
            </div>

            <div className="py-5 pr-4 sm:px-6">
              <div className="font-serif text-xl sm:text-2xl text-bureau-paper font-semibold tracking-tight">
                FREE ENTRY
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted mt-1">
                CONFIRMED TEAMS
              </div>
            </div>

            <div className="py-5 pl-4 sm:px-6">
              <div className="font-serif text-xl sm:text-2xl text-bureau-amber font-semibold tracking-tight">
                ₹5,000 + CERTS
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted mt-1">
                PRIZE POOL
              </div>
            </div>

            <div className="py-5 sm:pl-6 col-span-2 sm:col-span-1">
              <div className="font-serif text-xl sm:text-2xl text-bureau-paper font-semibold tracking-tight">
                {EVENT_DETAILS.venue.split(",")[0]}
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted mt-1">
                ASTERION LAB // TIET
              </div>
            </div>
          </div>
          <div className="hairline-h w-full" />
        </motion.div>
      </div>

      {/* 6. Full-Width Borderless Split-Chamber Interactive Corridor */}
      <div id="portals" className="relative z-30 w-full mt-20 sm:mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase text-bureau-teal tracking-[0.25em] block mb-1.5">
              + ACCESS CHAMBER // SELECT CLEARANCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-bureau-paper font-semibold tracking-tight">
              Enter Investigation Portal
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted">
            DUAL BIOMETRIC &amp; CIPHER CORRIDOR
          </span>
        </div>

        <PortalCorridor />

        {/* Borderless Network Telemetry Footer Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between font-mono text-[10px] text-bureau-muted tracking-[0.2em] uppercase gap-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span>HOSTED BY GENE × SATURNALIA &apos;51</span>
            <span className="hidden sm:inline text-white/15">|</span>
            <span>TIET PATIALA // PUNJAB</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-bureau-teal">
              <span className="w-1.5 h-1.5 rounded-full bg-bureau-teal animate-pulse" />
              <span>INCIDENT NETWORK ONLINE</span>
            </span>
            <span className="hidden sm:inline text-white/15">|</span>
            <span>VENUE: LP105 // ASTERION LAB</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
