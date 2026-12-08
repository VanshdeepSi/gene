"use client";

import React, { useMemo, useState } from "react";
import { playKeyTick } from "@/lib/audio";

interface ElectrophoresisDividerProps {
  label?: string;
  className?: string;
}

interface PacketSignature {
  id: string;
  code: string;
  timestamp: string;
  hexSignature: string;
  anomaly: string;
  severity: "CRITICAL" | "HIGH" | "TRACE";
  narrative: string;
  roundRef: string;
  xPercent: number;
}

const PACKET_NODES: PacketSignature[] = [
  {
    id: "pkt-rfid",
    code: "RFID-409",
    timestamp: "01:40:12",
    hexSignature: "0x42494F343039",
    anomaly: "PHYSICAL GATE ENTRY // LAB B-204",
    severity: "TRACE",
    narrative: "CardID #BIO-409 unlocked Lab B-204 seven minutes before remote session initiation.",
    roundRef: "ROUND 01",
    xPercent: 8,
  },
  {
    id: "pkt-ssh",
    code: "SSH-AUTH",
    timestamp: "01:46:44",
    hexSignature: "SHA256:CH1MERA-DK",
    anomaly: "REMOTE KEY ACCEPT // 172.16.44.89",
    severity: "CRITICAL",
    narrative: "Publickey accepted for 'dkapoor' on B204-PC03 from an unregistered corridor host.",
    roundRef: "ROUND 01",
    xPercent: 25,
  },
  {
    id: "pkt-sftp",
    code: "SFTP-EXFIL",
    timestamp: "01:48:03",
    hexSignature: "0x50454C41474F53",
    anomaly: "ASSET EGRESS // RELAY-EXT-99.NET",
    severity: "CRITICAL",
    narrative: "PELAGOS_V4.weights weights payload streamed outbound via external relay 198.51.100.99.",
    roundRef: "ROUND 04",
    xPercent: 42,
  },
  {
    id: "pkt-exif",
    code: "EXIF-CODON",
    timestamp: "02:02:19",
    hexSignature: "5'-AUG...UAA-3'",
    anomaly: "CODON CIPHER // GEL_PREVIEW.PNG",
    severity: "HIGH",
    narrative: "Embedded genetic sequence translates between START and STOP codons to unlock escrow key.",
    roundRef: "ROUND 02",
    xPercent: 59,
  },
  {
    id: "pkt-escrow",
    code: "ESCROW-NX",
    timestamp: "02:11:40",
    hexSignature: "ID:NX-2026-8841",
    anomaly: "NEXASYNTH BIOLABS // INR 12,00,000",
    severity: "HIGH",
    narrative: "Authenticated escrow receipt binds payout contract to /Users/asethi_bio/ export path.",
    roundRef: "ROUND 02",
    xPercent: 76,
  },
  {
    id: "pkt-stego",
    code: "STEGO-HEX",
    timestamp: "02:19:05",
    hexSignature: "MAC A4:83:E7:91",
    anomaly: "BASE16 METADATA // CORRIDOR LINK",
    severity: "CRITICAL",
    narrative: "Decoded UserComment in lab_badge_photo.jpg binds initials AS to corridor MAC at 01:48 AM.",
    roundRef: "ROUND 03",
    xPercent: 92,
  },
];

export function ElectrophoresisDivider({
  label = "INCIDENT TELEMETRY STREAM // PACKET INJECTION TRACE #SAT51",
  className = "",
}: ElectrophoresisDividerProps) {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const activePacket = PACKET_NODES[activeIndex];

  // Dynamically generate continuous oscilloscope SVG waveform spiking around active node
  const { primaryPath, harmonicPath } = useMemo(() => {
    const width = 1200;
    const midY = 58;
    const activeX = (activePacket.xPercent / 100) * width;

    const pPoints: string[] = [];
    const hPoints: string[] = [];

    for (let x = 0; x <= width; x += 6) {
      const dist = Math.abs(x - activeX);
      const localBoost = Math.exp(-(dist * dist) / (2 * 38 * 38));
      const baseWave =
        Math.sin(x * 0.025) * 4 +
        Math.sin(x * 0.08) * 2.5 +
        Math.cos(x * 0.19) * 1.5;
      const spikeWave = Math.sin((x - activeX) * 0.24) * 34 * localBoost;

      const y1 = midY + baseWave + spikeWave;
      const y2 =
        midY +
        Math.cos(x * 0.032) * 3.5 -
        Math.sin((x - activeX) * 0.18) * 20 * localBoost;

      pPoints.push(`${x === 0 ? "M" : "L"}${x.toFixed(1)},${y1.toFixed(1)}`);
      hPoints.push(`${x === 0 ? "M" : "L"}${x.toFixed(1)},${y2.toFixed(1)}`);
    }

    return {
      primaryPath: pPoints.join(" "),
      harmonicPath: hPoints.join(" "),
    };
  }, [activePacket]);

  return (
    <section
      aria-label="Incident Telemetry Stream"
      className={`relative w-full py-16 sm:py-20 overflow-hidden select-none ${className}`}
    >
      {/* Top Edge-to-Edge Telemetry Label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-bureau-muted">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-bureau-red animate-pulse" />
          <span>{label}</span>
        </div>
        <span className="text-bureau-paper/45">
          SIGNAL BUS: 01:40 — 02:19 IST // HOVER NODE TO ISOLATE VECTOR
        </span>
      </div>

      {/* Edge-to-Edge Living Oscilloscope Ribbon */}
      <div className="relative w-full">
        {/* Continuous SVG Waveform */}
        <div className="relative w-full h-28 sm:h-32 overflow-visible">
          <svg
            viewBox="0 0 1200 116"
            preserveAspectRatio="none"
            className="w-full h-full block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="traceRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.1" />
                <stop offset="25%" stopColor="#00E5FF" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#FF2A4B" stopOpacity="0.75" />
                <stop offset="85%" stopColor="#00E5FF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Baseline fiber-optic axis */}
            <line
              x1="0"
              y1="58"
              x2="1200"
              y2="58"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Harmonic Ghost Trace */}
            <path
              d={harmonicPath}
              fill="none"
              stroke="rgba(255, 42, 75, 0.28)"
              strokeWidth="1"
              className="transition-all duration-300 ease-out"
            />

            {/* Primary Forensic Signal Trace */}
            <path
              d={primaryPath}
              fill="none"
              stroke="url(#traceRibbonGrad)"
              strokeWidth="1.65"
              className="transition-all duration-300 ease-out"
            />
          </svg>

          {/* 6 Floating Telemetry Nodes Anchored Along Stream */}
          <div className="hidden md:block absolute inset-0 max-w-7xl mx-auto px-10">
            <div className="relative w-full h-full">
              {PACKET_NODES.map((pkt, idx) => {
                const isActive = idx === activeIndex;
                const isCritical = pkt.severity === "CRITICAL";
                const nodeColor = isCritical ? "bg-bureau-red" : "bg-bureau-teal";
                const textColor = isCritical ? "text-bureau-red" : "text-bureau-teal";

                return (
                  <button
                    key={pkt.id}
                    type="button"
                    onMouseEnter={() => {
                      if (activeIndex !== idx) {
                        setActiveIndex(idx);
                        playKeyTick();
                      }
                    }}
                    onClick={() => {
                      setActiveIndex(idx);
                      playKeyTick();
                    }}
                    style={{ left: `${pkt.xPercent}%` }}
                    className="group absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center focus:outline-none py-3 px-2"
                  >
                    {/* Floating Timestamp Above */}
                    <span
                      className={`font-mono text-[9px] tracking-[0.18em] mb-2 transition-colors ${
                        isActive ? "text-bureau-paper" : "text-bureau-muted/60 group-hover:text-bureau-paper"
                      }`}
                    >
                      {pkt.timestamp}
                    </span>

                    {/* Unboxed Signal Beacon Dot & Halo */}
                    <span className="relative flex items-center justify-center w-5 h-5">
                      {isActive && (
                        <span
                          className={`absolute inset-0 rounded-full animate-ping opacity-45 ${nodeColor}`}
                        />
                      )}
                      <span
                        className={`relative rounded-full transition-all duration-300 ${
                          isActive
                            ? `w-3 h-3 ${nodeColor} shadow-[0_0_16px_currentColor]`
                            : "w-2 h-2 bg-bureau-paper/55 group-hover:scale-125 group-hover:bg-bureau-teal"
                        }`}
                      />
                    </span>

                    {/* Floating Packet Code Below */}
                    <span
                      className={`font-mono text-[10px] tracking-[0.2em] uppercase mt-2 whitespace-nowrap transition-all ${
                        isActive
                          ? `${textColor} font-semibold`
                          : "text-bureau-muted group-hover:text-bureau-paper"
                      }`}
                    >
                      {pkt.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Interactive Node Selector Strip */}
        <div className="md:hidden px-4 flex items-center gap-4 overflow-x-auto no-scrollbar pb-3">
          {PACKET_NODES.map((pkt, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pkt.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  playKeyTick();
                }}
                className={`flex-shrink-0 py-2 font-mono text-[11px] tracking-[0.18em] uppercase border-b transition-colors ${
                  isActive
                    ? "border-bureau-teal text-bureau-teal font-semibold"
                    : "border-transparent text-bureau-muted"
                }`}
              >
                {pkt.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sleek Frameless HUD Readout (Corner + Crosshair Ticks, Zero Box Border) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-6">
        <div className="relative py-5 px-4 sm:px-8 bg-white/[0.015] backdrop-blur-[2px]">
          {/* Subtle + Corner Registration Marks */}
          <span aria-hidden="true" className="absolute top-1 left-1 font-mono text-[10px] text-white/25">+</span>
          <span aria-hidden="true" className="absolute top-1 right-1 font-mono text-[10px] text-white/25">+</span>
          <span aria-hidden="true" className="absolute bottom-1 left-1 font-mono text-[10px] text-white/25">+</span>
          <span aria-hidden="true" className="absolute bottom-1 right-1 font-mono text-[10px] text-white/25">+</span>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.22em] uppercase">
                <span
                  className={
                    activePacket.severity === "CRITICAL"
                      ? "text-bureau-red font-semibold"
                      : activePacket.severity === "HIGH"
                      ? "text-bureau-amber font-semibold"
                      : "text-bureau-teal font-semibold"
                  }
                >
                  [{activePacket.severity}] {activePacket.code}
                </span>
                <span className="text-white/20">|</span>
                <span className="text-bureau-paper/80">{activePacket.hexSignature}</span>
                <span className="text-white/20">|</span>
                <span className="text-bureau-muted">{activePacket.anomaly}</span>
              </div>
              <p className="font-sans text-sm text-bureau-paper-dark/95 leading-relaxed max-w-3xl">
                {activePacket.narrative}
              </p>
            </div>

            <a
              href="#rounds"
              onClick={() => playKeyTick()}
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-bureau-teal hover:text-white transition-colors whitespace-nowrap self-start lg:self-center"
            >
              <span>TRACE IN {activePacket.roundRef}</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ElectrophoresisDivider;
