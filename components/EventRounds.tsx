"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { INVESTIGATION_ROUNDS, SCORING_RUBRIC, EVENT_DETAILS } from "@/data/events";
import { playKeyTick } from "@/lib/audio";

function RoundSchematic({ roundNumber }: { roundNumber: number }) {
  switch (roundNumber) {
    case 1:
      return (
        <svg viewBox="0 0 380 240" fill="none" className="w-full h-auto max-w-md mx-auto">
          <defs>
            <linearGradient id="r1Vec" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF2A4B" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
          </defs>
          {/* Ambient concentric coordinate grid */}
          <circle cx="190" cy="120" r="95" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
          <circle cx="190" cy="120" r="56" stroke="rgba(0,229,255,0.12)" />
          {/* Attack vectors */}
          <path d="M52 175 C105 175, 118 82, 185 82" stroke="#FF2A4B" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M185 82 L322 128" stroke="url(#r1Vec)" strokeWidth="1.6" />
          <path d="M68 58 L185 82" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="2 4" />
          {/* Nodes */}
          <circle cx="52" cy="175" r="5" fill="#FF2A4B" />
          <circle cx="52" cy="175" r="11" stroke="#FF2A4B" strokeOpacity="0.35" />
          <text x="20" y="202" fill="#FF2A4B" fontSize="9" fontFamily="monospace">172.16.44.89 (CORRIDOR)</text>

          <circle cx="68" cy="58" r="3.5" fill="#EAE3D2" fillOpacity="0.7" />
          <text x="18" y="42" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">RFID #BIO-409 (01:40 AM)</text>

          <circle cx="185" cy="82" r="5.5" fill="#00E5FF" />
          <circle cx="185" cy="82" r="13" stroke="#00E5FF" strokeOpacity="0.35" />
          <text x="148" y="60" fill="#00E5FF" fontSize="9" fontFamily="monospace">B204-PC03 (.103)</text>

          <circle cx="322" cy="128" r="5" fill="#FF2A4B" />
          <text x="255" y="154" fill="#EAE3D2" fontSize="9" fontFamily="monospace">RELAY-EXT-99</text>
          <text x="255" y="167" fill="#8B95A5" fontSize="8" fontFamily="monospace">SFTP 01:48:03 AM</text>
        </svg>
      );

    case 2:
      return (
        <svg viewBox="0 0 380 240" fill="none" className="w-full h-auto max-w-md mx-auto">
          {/* DNA / mRNA codon ribbon translation */}
          <line x1="20" y1="68" x2="360" y2="68" stroke="rgba(255,255,255,0.08)" />
          <line x1="20" y1="158" x2="360" y2="158" stroke="rgba(255,255,255,0.08)" />
          {[
            { c: "AUG", aa: "M", col: "#00E5FF" },
            { c: "GUA", aa: "V", col: "#EAE3D2" },
            { c: "GCC", aa: "A", col: "#EAE3D2" },
            { c: "UAU", aa: "Y", col: "#EAE3D2" },
            { c: "UGU", aa: "C", col: "#F5A623" },
            { c: "AGG", aa: "R", col: "#F5A623" },
            { c: "UAC", aa: "Y", col: "#F5A623" },
            { c: "CCG", aa: "P", col: "#F5A623" },
            { c: "ACU", aa: "T", col: "#F5A623" },
            { c: "UAA", aa: "■", col: "#FF2A4B" },
          ].map((item, idx) => {
            const x = 28 + idx * 35;
            return (
              <g key={item.c + idx}>
                <line x1={x + 12} y1="68" x2={x + 12} y2="158" stroke={item.col} strokeOpacity="0.28" strokeDasharray="2 3" />
                <circle cx={x + 12} cy="68" r="3" fill={item.col} />
                <text x={x} y="52" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">{item.c}</text>
                <circle cx={x + 12} cy="158" r="4" fill={item.col} fillOpacity="0.85" />
                <text x={x + 8} y="180" fill={item.col} fontSize="11" fontWeight="700" fontFamily="monospace">{item.aa}</text>
              </g>
            );
          })}
          <text x="28" y="214" fill="#00E5FF" fontSize="9.5" fontFamily="monospace">
            ESCROW KEY :: MVAYCRYPT → NEXASYNTH (INR 12,00,000)
          </text>
        </svg>
      );

    case 3:
      return (
        <svg viewBox="0 0 380 240" fill="none" className="w-full h-auto max-w-md mx-auto">
          {/* Suspect Cross-Link Constellation */}
          <line x1="190" y1="112" x2="74" y2="54" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 4" />
          <line x1="190" y1="112" x2="310" y2="54" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 4" />
          <line x1="190" y1="112" x2="306" y2="180" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 4" />
          <line x1="190" y1="112" x2="86" y2="176" stroke="#FF2A4B" strokeWidth="1.6" />

          {/* Eliminated suspects */}
          <circle cx="74" cy="54" r="4" fill="#8B95A5" />
          <text x="26" y="38" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">DK // ELIMINATED</text>

          <circle cx="310" cy="54" r="4" fill="#8B95A5" />
          <text x="242" y="38" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">VR // NO ACCESS</text>

          <circle cx="306" cy="180" r="4" fill="#8B95A5" />
          <text x="234" y="200" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">NG // UNMODIFIED</text>

          {/* Primary culprit match */}
          <circle cx="86" cy="176" r="6" fill="#FF2A4B" />
          <circle cx="86" cy="176" r="14" stroke="#FF2A4B" strokeOpacity="0.4" />
          <text x="24" y="204" fill="#FF2A4B" fontSize="9" fontFamily="monospace">AS // STEGO MAC + COMMIT 22:15</text>

          {/* Center SHA hash hub */}
          <circle cx="190" cy="112" r="22" stroke="#00E5FF" strokeOpacity="0.45" strokeDasharray="4 4" />
          <circle cx="190" cy="112" r="4.5" fill="#00E5FF" />
          <text x="148" y="148" fill="#00E5FF" fontSize="8.5" fontFamily="monospace">SHA256:CH1MERA-DK-409</text>
        </svg>
      );

    case 4:
      return (
        <svg viewBox="0 0 380 240" fill="none" className="w-full h-auto max-w-md mx-auto">
          {/* Chronological Hash Integrity Chain */}
          <line x1="36" y1="115" x2="344" y2="115" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          {[
            { id: "E-17", status: "VERIFIED", y: 76, col: "#00E5FF", x: 58 },
            { id: "E-18", status: "VERIFIED", y: 156, col: "#00E5FF", x: 146 },
            { id: "E-19", status: "REJECTED", y: 76, col: "#FF2A4B", x: 234 },
            { id: "E-20", status: "DERIVATIVE", y: 156, col: "#F5A623", x: 322 },
          ].map((node) => (
            <g key={node.id}>
              <line x1={node.x} y1="115" x2={node.x} y2={node.y} stroke={node.col} strokeOpacity="0.55" />
              <circle cx={node.x} cy="115" r="4" fill={node.col} />
              <circle cx={node.x} cy={node.y} r="6" stroke={node.col} strokeWidth="1.3" />
              <text x={node.x - 14} y={node.y - 14} fill="#EAE3D2" fontSize="10" fontWeight="700" fontFamily="monospace">
                {node.id}
              </text>
              <text x={node.x - 24} y={node.y + 22} fill={node.col} fontSize="8" fontFamily="monospace">
                {node.status}
              </text>
            </g>
          ))}
          <text x="36" y="215" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">
            PRESERVE VOLATILE RAM · QUARANTINE CONTROL POINT
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 380 240" fill="none" className="w-full h-auto max-w-md mx-auto">
          {/* Tribunal 4-Stage Radar */}
          <circle cx="190" cy="115" r="82" stroke="rgba(255,255,255,0.08)" />
          <circle cx="190" cy="115" r="54" stroke="rgba(0,229,255,0.18)" strokeDasharray="3 4" />
          <circle cx="190" cy="115" r="26" stroke="rgba(255,42,75,0.35)" />
          <polygon points="190,33 272,115 190,197 108,115" stroke="#00E5FF" strokeOpacity="0.45" strokeWidth="1.2" fill="rgba(0,229,255,0.04)" />

          <circle cx="190" cy="33" r="4" fill="#00E5FF" />
          <text x="150" y="20" fill="#EAE3D2" fontSize="8.5" fontFamily="monospace">PREPARATION</text>

          <circle cx="272" cy="115" r="4" fill="#00E5FF" />
          <text x="282" y="118" fill="#EAE3D2" fontSize="8.5" fontFamily="monospace">ACCESS</text>

          <circle cx="190" cy="197" r="4" fill="#FF2A4B" />
          <text x="158" y="216" fill="#FF2A4B" fontSize="8.5" fontFamily="monospace">EXECUTION</text>

          <circle cx="108" cy="115" r="4" fill="#F5A623" />
          <text x="48" y="118" fill="#F5A623" fontSize="8.5" fontFamily="monospace">BENEFIT</text>

          <circle cx="190" cy="115" r="3" fill="#EAE3D2" />
          <text x="132" y="232" fill="#8B95A5" fontSize="8.5" fontFamily="monospace">
            WHO · HOW · WHY · PROOF
          </text>
        </svg>
      );
  }
}

export function EventRounds() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentRound = INVESTIGATION_ROUNDS[activeIdx];
  const currentRubric = SCORING_RUBRIC[activeIdx];
  const progressPercent = (activeIdx / (INVESTIGATION_ROUNDS.length - 1)) * 100;

  const selectRound = (idx: number) => {
    setActiveIdx(idx);
    playKeyTick();
  };

  return (
    <section
      id="rounds"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="hairline-h w-full mb-16 sm:mb-20" />

      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bureau-teal mb-2">
              + OPERATIONAL PROTOCOL // 5 ROUNDS
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bureau-paper font-semibold tracking-tight leading-[1.02]">
              The 5 Investigation Rounds
            </h2>
            <p className="font-sans text-sm sm:text-base text-bureau-muted mt-3 max-w-2xl leading-[1.68]">
              Teams advance sequentially through five forensic stages—from network breach telemetry and codon decryption to suspect elimination and live tribunal defense.
            </p>
          </div>

          <div className="flex items-center gap-8 font-mono text-xs flex-shrink-0">
            <div>
              <span className="block text-[9px] tracking-[0.2em] uppercase text-bureau-muted">
                TOTAL RUNTIME
              </span>
              <span className="text-bureau-teal font-semibold text-base">
                {EVENT_DETAILS.runtime.toUpperCase()}
              </span>
            </div>
            <span className="h-8 w-px bg-white/10" aria-hidden="true" />
            <div>
              <span className="block text-[9px] tracking-[0.2em] uppercase text-bureau-muted">
                TOTAL SCORE
              </span>
              <span className="text-bureau-amber font-semibold text-base">
                {EVENT_DETAILS.totalScore.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Connected Forensic Timeline Track (01 -> 05) */}
        <div className="relative mb-12 sm:mb-16">
          {/* Background Thread */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-5 left-6 right-6 h-px bg-white/[0.08]"
          />
          {/* Active Crimson/Cyan Progress Thread */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-5 left-6 h-px bg-gradient-to-r from-bureau-red via-bureau-teal to-bureau-teal transition-all duration-500 ease-out"
            style={{
              width: `calc(${progressPercent}% - ${progressPercent === 0 ? 0 : 12}px)`,
              maxWidth: "calc(100% - 48px)",
            }}
          />

          <div className="grid grid-cols-5 gap-2 sm:gap-4 relative z-10">
            {INVESTIGATION_ROUNDS.map((r, idx) => {
              const isSelected = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <button
                  key={r.roundNumber}
                  type="button"
                  onClick={() => selectRound(idx)}
                  className="group text-left focus:outline-none py-1"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-mono text-xs sm:text-sm font-semibold transition-all duration-300 ${
                        isSelected
                          ? "bg-[#05070A] text-bureau-teal ring-1 ring-bureau-teal shadow-[0_0_20px_rgba(0,229,255,0.35)]"
                          : isPast
                          ? "bg-[#05070A] text-bureau-paper ring-1 ring-bureau-red/60"
                          : "bg-[#05070A] text-bureau-muted ring-1 ring-white/15 group-hover:ring-white/40 group-hover:text-bureau-paper"
                      }`}
                    >
                      0{r.roundNumber}
                    </span>
                    <span
                      className={`hidden md:inline font-mono text-[10px] tracking-[0.18em] uppercase transition-colors ${
                        isSelected ? "text-bureau-teal font-semibold" : "text-bureau-muted"
                      }`}
                    >
                      {r.duration} · {r.points}P
                    </span>
                  </div>
                  <div
                    className={`hidden sm:block font-serif text-sm lg:text-base font-medium truncate transition-colors ${
                      isSelected
                        ? "text-bureau-paper"
                        : "text-bureau-muted group-hover:text-bureau-paper/80"
                    }`}
                  >
                    {r.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Editorial Case-File Stage (Zero Outer Card Box) */}
        <div className="relative py-8 sm:py-12 border-t border-b border-white/[0.08]">
          {/* Subtle corner registration marks */}
          <span aria-hidden="true" className="hidden sm:block absolute top-2 left-0 font-mono text-[11px] text-white/20">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute top-2 right-0 font-mono text-[11px] text-white/20">+</span>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentRound.roundNumber}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Left Editorial Content */}
              <div className="lg:col-span-7 relative">
                {/* Massive Low-Opacity Watermark Numeral */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none font-serif text-[7rem] sm:text-[10rem] leading-none font-bold text-white/[0.03] absolute -top-8 -left-3"
                >
                  0{currentRound.roundNumber}
                </div>

                <div className="relative z-10">
                  {/* Inline Telemetry Header */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.22em] uppercase mb-3">
                    <span className="text-bureau-red font-semibold">
                      {currentRound.codeName}
                    </span>
                    <span className="text-white/20">·</span>
                    <span className="text-bureau-teal">{currentRound.duration}</span>
                    <span className="text-white/20">·</span>
                    <span className="text-bureau-amber font-semibold">
                      {currentRound.points} PTS
                    </span>
                  </div>

                  {/* Round Serif Title */}
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bureau-paper font-semibold tracking-tight leading-[1.08] mb-5">
                    {currentRound.title}
                  </h3>

                  {/* Ultra-Readable Mission Objective */}
                  <p className="font-sans text-base text-bureau-paper-dark/95 leading-[1.7] mb-8 max-w-2xl">
                    {currentRound.objective}
                  </p>

                  {/* Scannable Forensic Objectives */}
                  <div className="space-y-3.5 mb-8">
                    <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-bureau-muted">
                      FIELD OBJECTIVES
                    </div>
                    {currentRound.taskDetails.map((task, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3.5 font-sans text-sm text-bureau-paper/85 leading-[1.6]"
                      >
                        <span className="font-mono text-xs text-bureau-teal mt-1 flex-shrink-0">
                          +
                        </span>
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>

                  {/* Deliverable & Judicial Rubric Inline Strip */}
                  <div className="pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-bureau-muted block mb-1">
                        REQUIRED DELIVERABLE
                      </span>
                      <span className="font-sans text-sm text-bureau-paper font-medium">
                        {currentRound.deliverable}
                      </span>
                    </div>
                    {currentRubric && (
                      <div>
                        <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-bureau-amber block mb-1">
                          SCORING BREAKDOWN ({currentRubric.points} PTS)
                        </span>
                        <span className="font-sans text-xs sm:text-sm text-bureau-muted leading-relaxed">
                          {currentRubric.breakdown}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Borderless Forensic Micro-Schematic */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-white/[0.08] lg:pl-10">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-bureau-muted mb-4 flex items-center justify-between">
                    <span>SCHEMATIC // STAGE 0{currentRound.roundNumber}</span>
                    <span className="text-bureau-teal">LIVE TRACE</span>
                  </div>
                  <div className="py-4">
                    <RoundSchematic roundNumber={currentRound.roundNumber} />
                  </div>
                </div>

                {/* Prev / Next Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] font-mono text-[11px] tracking-[0.2em] uppercase">
                  <button
                    type="button"
                    disabled={activeIdx === 0}
                    onClick={() => selectRound(Math.max(0, activeIdx - 1))}
                    className="py-2 text-bureau-muted hover:text-bureau-teal disabled:opacity-25 transition-colors"
                  >
                    ← PREV STAGE
                  </button>
                  <span className="text-bureau-muted/60 text-[10px]">
                    0{activeIdx + 1} / 0{INVESTIGATION_ROUNDS.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeIdx === INVESTIGATION_ROUNDS.length - 1}
                    onClick={() =>
                      selectRound(Math.min(INVESTIGATION_ROUNDS.length - 1, activeIdx + 1))
                    }
                    className="py-2 text-bureau-muted hover:text-bureau-teal disabled:opacity-25 transition-colors"
                  >
                    NEXT STAGE →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Borderless Investigator Protocol Strip (No Box Grid) */}
        <div className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-white/[0.08]">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-teal block mb-1">
              TEAM COMPOSITION
            </span>
            <p className="font-sans text-sm text-bureau-paper-dark">
              3 to 5 investigators per team. Cross-branch squads permitted.
            </p>
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-teal block mb-1">
              FIELD EQUIPMENT
            </span>
            <p className="font-sans text-sm text-bureau-paper-dark">
              Carry one team laptop with terminal access &amp; campus Wi-Fi.
            </p>
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-teal block mb-1">
              TIE-BREAKER MATRIX
            </span>
            <p className="font-sans text-sm text-bureau-paper-dark">
              Fewest hint tokens consumed, earliest submission timestamp &amp; tribunal confidence.
            </p>
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-amber block mb-1">
              COMMAND VENUE
            </span>
            <p className="font-sans text-sm text-bureau-paper-dark">
              LP105, Asterion Bio-Computational Lab · Free for confirmed teams.
            </p>
          </div>
        </div>

        {/* Bold Unboxed Full-Width Magnetic CTA Strip */}
        <Link
          href="/participant"
          onClick={() => playKeyTick()}
          className="group relative flex items-center justify-between py-7 sm:py-9 border-b border-white/[0.08] overflow-hidden focus:outline-none"
        >
          {/* Ambient hover sweep */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-bureau-teal/[0.07] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          />
          <div className="relative z-10">
            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-bureau-teal block mb-1">
              DIRECT FIELD ACCESS // NO LOGIN REQUIRED
            </span>
            <span className="font-serif text-2xl sm:text-4xl text-bureau-paper font-semibold group-hover:text-white transition-colors">
              Enter Participant Portal &amp; Live Dispatches
            </span>
          </div>
          <span className="relative z-10 font-mono text-2xl sm:text-3xl text-bureau-teal transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

export default EventRounds;
