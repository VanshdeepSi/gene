"use client";

import React, { useRef, useState } from "react";
import { playKeyTick, playAccessGrantedBeep } from "@/lib/audio";

const SYMBOLS = [
  { id: "A", name: "ADENINE-α", symbol: "Ψ", meaning: "Initiator sequence", freq: "432 Hz" },
  { id: "C", name: "CYTOSINE-β", symbol: "Ω", meaning: "Epigenetic methylator", freq: "528 Hz" },
  { id: "G", name: "GUANINE-γ", symbol: "Δ", meaning: "Quadruplex knot", freq: "639 Hz" },
  { id: "T", name: "THYMINE-δ", symbol: "Σ", meaning: "UV photoreactive base", freq: "741 Hz" },
  { id: "U", name: "URACIL-ε", symbol: "Φ", meaning: "Ribosomal messenger", freq: "852 Hz" },
];

export function MentalistMindReader() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"SELECT" | "ANALYZING" | "REVEALED">("SELECT");
  const [selectedSymbol, setSelectedSymbol] = useState<(typeof SYMBOLS)[0] | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [analyzingText, setAnalyzingText] = useState("CAPTURING MICRO-SACCADES...");
  const [telemetry, setTelemetry] = useState({ drift: "0.02°", velocity: "0 px/ms" });
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const lastPointer = useRef({ x: 0, y: 0, t: 0 });

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-18, Math.min(18, (e.clientX - cx) * 0.04));
    const dy = Math.max(-14, Math.min(14, (e.clientY - cy) * 0.04));
    setPupilOffset({ x: dx, y: dy });

    const now = performance.now();
    const dt = Math.max(8, now - lastPointer.current.t);
    const dist = Math.hypot(e.clientX - lastPointer.current.x, e.clientY - lastPointer.current.y);
    const vel = (dist / dt).toFixed(2);
    const driftDeg = (Math.hypot(dx, dy) * 0.14).toFixed(2);
    lastPointer.current = { x: e.clientX, y: e.clientY, t: now };
    setTelemetry({ drift: `${driftDeg}°`, velocity: `${vel} px/ms` });
  };

  const handleStartAnalysis = (sym: (typeof SYMBOLS)[0]) => {
    setSelectedSymbol(sym);
    setStage("ANALYZING");
    setAnalyzingText("CAPTURING MICRO-SACCADES...");
    playKeyTick();

    setTimeout(() => {
      setAnalyzingText("SYNTHESIZING COGNITIVE TELEMETRY...");
      playKeyTick();
    }, 650);

    setTimeout(() => {
      setAnalyzingText("INTERCEPTING SYNAPTIC WAVEFORM...");
      playKeyTick();
    }, 1350);

    setTimeout(() => {
      setStage("REVEALED");
      playAccessGrantedBeep();
    }, 2050);
  };

  const handleReset = () => {
    setStage("SELECT");
    setSelectedSymbol(null);
    setHoveredId(null);
    playKeyTick();
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleStageMove}
      className="relative py-12 sm:py-16 overflow-hidden select-none"
    >
      {/* Concentric Ocular Iris / Radar Rings Tracking Cursor Velocity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="relative w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${pupilOffset.x}px, ${pupilOffset.y}px, 0)`,
          }}
        >
          <svg
            viewBox="0 0 540 540"
            fill="none"
            className="w-full h-full opacity-55"
          >
            <circle
              cx="270"
              cy="270"
              r="250"
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="4 10"
              className="origin-center animate-spin-slow"
            />
            <circle
              cx="270"
              cy="270"
              r="185"
              stroke="rgba(0,229,255,0.12)"
              strokeDasharray="16 8 2 8"
              className="origin-center animate-spin-reverse"
            />
            <circle
              cx="270"
              cy="270"
              r="118"
              stroke={stage === "ANALYZING" ? "rgba(255,42,75,0.45)" : "rgba(0,229,255,0.18)"}
              strokeWidth="1"
            />
            <line x1="270" y1="8" x2="270" y2="532" stroke="rgba(255,255,255,0.035)" />
            <line x1="8" y1="270" x2="532" y2="270" stroke="rgba(255,255,255,0.035)" />
          </svg>
        </div>
      </div>

      {/* Live Ocular Telemetry Bar (Frameless) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-white/[0.08] font-mono text-[10px] tracking-[0.22em] uppercase text-bureau-muted">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-bureau-teal animate-pulse" />
          <span className="text-bureau-paper">OCULAR CALIBRATION STAGE // PROTOCOL #M-88</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <span>
            SACCADE DRIFT: <span className="text-bureau-teal">{telemetry.drift}</span>
          </span>
          <span>
            CADENCE: <span className="text-bureau-paper">{telemetry.velocity}</span>
          </span>
          <span className="hidden sm:inline text-bureau-red">
            {hoveredId ? `LOCK: SIGIL-${hoveredId}` : "AWAITING FOCUS"}
          </span>
        </div>
      </div>

      {/* Stage 1: Borderless Floating Holographic Sigils */}
      {stage === "SELECT" && (
        <div className="relative z-10 py-4 sm:py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 items-center justify-items-center [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
            {SYMBOLS.map((s) => {
              const isFocused = hoveredId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onMouseEnter={() => {
                    setHoveredId(s.id);
                    playKeyTick();
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(s.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => handleStartAnalysis(s)}
                  className="group relative w-full max-w-[170px] py-8 px-4 flex flex-col items-center justify-center text-center focus:outline-none transition-transform duration-300 ease-out hover:-translate-y-1.5 active:scale-95"
                >
                  {/* Holographic Radial Glow Under Sigil */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-2 rounded-full transition-opacity duration-300 pointer-events-none ${
                      isFocused ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(0, 229, 255, 0.16) 0%, rgba(0, 229, 255, 0.03) 50%, transparent 72%)",
                    }}
                  />

                  {/* Locking L-Bracket Corner Reticle on Hover */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-2 w-3 h-3 border-t border-l border-bureau-teal transition-all duration-200 ${
                      isFocused ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 right-2 w-3 h-3 border-t border-r border-bureau-teal transition-all duration-200 ${
                      isFocused ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-2 left-2 w-3 h-3 border-b border-l border-bureau-teal transition-all duration-200 ${
                      isFocused ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-2 right-2 w-3 h-3 border-b border-r border-bureau-teal transition-all duration-200 ${
                      isFocused ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
                  />

                  <span
                    className={`relative font-serif text-5xl sm:text-6xl mb-3 transition-all duration-300 ${
                      isFocused
                        ? "text-bureau-teal drop-shadow-[0_0_24px_rgba(0,229,255,0.65)] scale-110"
                        : "text-bureau-paper/85 group-hover:text-bureau-teal"
                    }`}
                  >
                    {s.symbol}
                  </span>

                  <span className="relative font-mono text-[11px] font-semibold text-bureau-paper tracking-[0.2em] uppercase">
                    {s.name}
                  </span>
                  <span className="relative font-sans text-xs text-bureau-muted mt-1 leading-snug">
                    {s.meaning}
                  </span>
                  <span
                    className={`relative font-mono text-[9px] tracking-[0.2em] mt-2 transition-opacity duration-200 ${
                      isFocused ? "text-bureau-teal opacity-100" : "text-bureau-muted/40 opacity-70"
                    }`}
                  >
                    {s.freq}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-center font-mono text-[10px] tracking-[0.24em] uppercase text-bureau-muted mt-8">
            FIXATE ON ONE CODON SIGIL TO INITIATE RESONANCE LOCK
          </p>
        </div>
      )}

      {/* Stage 2: Analyzing Ocular Telemetry */}
      {stage === "ANALYZING" && (
        <div className="relative z-10 py-14 flex flex-col items-center justify-center text-center">
          <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-bureau-teal/25 border-t-bureau-teal animate-spin" />
            <div className="absolute inset-3 rounded-full border border-bureau-red/30 border-b-bureau-red animate-spin-reverse" />
            <span className="font-mono text-[11px] tracking-[0.25em] text-bureau-teal animate-pulse">
              SCAN
            </span>
          </div>
          <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-bureau-teal mb-2">
            {analyzingText}
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted">
            ISOLATING NEURO-FORENSIC RESPONSE WAVEFORM
          </p>
        </div>
      )}

      {/* Stage 3: Prediction Revealed (Borderless Editorial Split) */}
      {stage === "REVEALED" && selectedSymbol && (
        <div className="relative z-10 py-8 animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 max-w-3xl mx-auto">
            <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0, 229, 255, 0.22) 0%, transparent 72%)",
                }}
              />
              <span className="relative font-serif text-6xl text-bureau-teal drop-shadow-[0_0_24px_rgba(0,229,255,0.55)]">
                {selectedSymbol.symbol}
              </span>
            </div>

            <div className="space-y-2.5 text-center sm:text-left">
              <div className="font-mono text-[10px] text-bureau-teal tracking-[0.24em] uppercase">
                + NEURAL PATTERN LOCKED // RESONANCE {selectedSymbol.freq}
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-bureau-paper font-semibold">
                You focused on {selectedSymbol.name}.
              </h4>
              <p className="font-sans text-sm text-bureau-paper-dark leading-[1.7] max-w-xl">
                Cursor deceleration and dwell cadence matched the harmonic baseline of the{" "}
                <span className="text-bureau-paper font-medium">{selectedSymbol.meaning}</span>. The Bureau mapped your intent before transmission.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 max-w-3xl mx-auto">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted">
              CONFIDENCE: 99.8% // CODON VERIFIED
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-bureau-teal hover:text-white transition-colors py-1"
            >
              [ RECALIBRATE MATRIX → ]
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MentalistMindReader;
