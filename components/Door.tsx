"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { playAccessGrantedBeep, playKeyTick } from "@/lib/audio";

export interface PortalChamberProps {
  role: "AGENT" | "HANDLER";
  title: string;
  subtitle: string;
  destination: string;
  description: string;
  clearanceLevel: string;
  accent: "teal" | "red";
  caseNumber: string;
  ctaLabel: string;
  isExpanded?: boolean;
  isCompressed?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

function ChamberSlot({
  role,
  title,
  subtitle,
  destination,
  description,
  clearanceLevel,
  accent,
  caseNumber,
  ctaLabel,
  isExpanded = false,
  isCompressed = false,
  onHoverChange,
}: PortalChamberProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [granted, setGranted] = useState(false);

  const isTeal = accent === "teal";

  const handleActivate = () => {
    if (isScanning || granted) return;
    setIsScanning(true);
    playKeyTick();

    setTimeout(() => {
      setGranted(true);
      playAccessGrantedBeep();
      setTimeout(() => {
        router.push(destination);
      }, 520);
    }, 180);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };

  const setHoveredState = (next: boolean) => {
    setIsHovered(next);
    onHoverChange?.(next);
    if (next) playKeyTick();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${title} (${subtitle}) - Proceed to ${destination}`}
      onClick={handleActivate}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHoveredState(true)}
      onMouseLeave={() => setHoveredState(false)}
      onFocus={() => setHoveredState(true)}
      onBlur={() => setHoveredState(false)}
      className={`group relative flex flex-col justify-between py-10 sm:py-14 px-4 sm:px-10 lg:px-14 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none overflow-hidden select-none ${
        isExpanded
          ? "lg:flex-[1.16]"
          : isCompressed
          ? "lg:flex-[0.86] opacity-75 lg:opacity-80"
          : "lg:flex-1"
      }`}
    >
      {/* Ambient Radial Illumination (NO box borders!) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isHovered || granted ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: isTeal
            ? "radial-gradient(ellipse 75% 70% at 30% 50%, rgba(0, 229, 255, 0.13) 0%, rgba(0, 229, 255, 0.03) 45%, transparent 75%)"
            : "radial-gradient(ellipse 75% 70% at 70% 50%, rgba(255, 42, 75, 0.13) 0%, rgba(255, 42, 75, 0.03) 45%, transparent 75%)",
        }}
      />

      {/* Minimal Forensic Corner + Registration Ticks */}
      <span
        aria-hidden="true"
        className={`hidden sm:block absolute top-4 ${
          isTeal ? "left-4" : "right-4"
        } font-mono text-[11px] transition-colors duration-300 ${
          isHovered
            ? isTeal
              ? "text-bureau-teal"
              : "text-bureau-red"
            : "text-white/15"
        }`}
      >
        +
      </span>

      {/* Top Telemetry Line */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-8">
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-bureau-muted">
          <span
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              granted
                ? isTeal
                  ? "bg-bureau-teal shadow-[0_0_10px_#00E5FF]"
                  : "bg-bureau-red shadow-[0_0_10px_#FF2A4B]"
                : isHovered
                ? isTeal
                  ? "bg-bureau-teal animate-ping"
                  : "bg-bureau-red animate-ping"
                : "bg-white/25"
            }`}
          />
          <span>{caseNumber}</span>
        </div>

        <span
          className={`font-mono text-[10px] tracking-[0.22em] uppercase transition-colors duration-300 ${
            isTeal ? "text-bureau-teal/85" : "text-bureau-red/90"
          }`}
        >
          {clearanceLevel}
        </span>
      </div>

      {/* Main Content + Unboxed SVG Biometric / Cipher Ring */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div className="max-w-md space-y-3">
          <div className="font-mono text-[11px] text-bureau-muted uppercase tracking-[0.22em]">
            {subtitle}
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] text-bureau-paper font-semibold tracking-[-0.015em] leading-[1.05] group-hover:text-white transition-colors">
            {title}
          </h3>
          <p className="font-sans text-sm text-bureau-muted leading-[1.65]">
            {description}
          </p>
        </div>

        {/* Unboxed Precision SVG Biometric / Cipher Ring */}
        <div className="relative flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center self-start sm:self-center">
          {role === "AGENT" ? (
            /* Precision Iris + Fingerprint Biometric Ring */
            <svg
              width="104"
              height="104"
              viewBox="0 0 104 104"
              fill="none"
              aria-hidden="true"
              className="overflow-visible"
            >
              {/* Outer rotating reticle ring */}
              <circle
                cx="52"
                cy="52"
                r="46"
                stroke="#00E5FF"
                strokeWidth="0.75"
                strokeDasharray="6 8"
                strokeOpacity={isHovered ? "0.65" : "0.2"}
                className="origin-center transition-all duration-500 animate-spin-slow"
              />
              <circle
                cx="52"
                cy="52"
                r="38"
                stroke={isHovered || granted ? "#00E5FF" : "#EAE3D2"}
                strokeWidth="0.8"
                strokeOpacity={isHovered || granted ? "0.45" : "0.14"}
                className="transition-all duration-300"
              />
              {/* Animated Fingerprint Arcs */}
              <g
                transform="translate(38, 34)"
                className={`transition-colors duration-300 ${
                  granted
                    ? "text-bureau-teal"
                    : isHovered
                    ? "text-bureau-teal"
                    : "text-bureau-paper/45"
                }`}
              >
                <path
                  d="M14 3C7.5 3 3 7.8 3 14V22C3 27 6 31 10 33"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 46,
                    strokeDashoffset: isHovered || granted ? 0 : 28,
                    transition: "stroke-dashoffset 0.55s ease-out",
                  }}
                />
                <path
                  d="M14 8C9.5 8 7 11.5 7 16V22C7 26 9.5 29 13 30"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 38,
                    strokeDashoffset: isHovered || granted ? 0 : 20,
                    transition: "stroke-dashoffset 0.65s ease-out",
                  }}
                />
                <path
                  d="M14 13C12 13 11 14.8 11 17V22C11 24.5 12.5 26.5 15 27"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 26,
                    strokeDashoffset: isHovered || granted ? 0 : 12,
                    transition: "stroke-dashoffset 0.7s ease-out",
                  }}
                />
                <path
                  d="M14 18V21"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M25 15C25 8 20.5 3 14 3M21 17C21 12 18 8 14 8M18 24V17C18 14.5 16.5 13 14 13M23 21C23 25.5 20.5 29 17 31"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          ) : (
            /* Precision Cryptographic Cipher-Ring Lock */
            <svg
              width="104"
              height="104"
              viewBox="0 0 104 104"
              fill="none"
              aria-hidden="true"
              className="overflow-visible"
            >
              {/* Outer segmented cipher dial */}
              <circle
                cx="52"
                cy="52"
                r="46"
                stroke="#FF2A4B"
                strokeWidth="0.9"
                strokeDasharray="14 6 3 6"
                strokeOpacity={isHovered || granted ? "0.75" : "0.25"}
                className="origin-center animate-spin-slow transition-opacity duration-300"
              />
              {/* Counter-rotating inner cipher track */}
              <circle
                cx="52"
                cy="52"
                r="34"
                stroke={isHovered || granted ? "#FF2A4B" : "#EAE3D2"}
                strokeWidth="1"
                strokeDasharray="3 7"
                strokeOpacity={isHovered || granted ? "0.6" : "0.2"}
                className="origin-center animate-spin-reverse transition-all duration-300"
              />
              {/* Cardinal ticks */}
              <path
                d="M52 2V10M52 94V102M2 52H10M94 52H102"
                stroke="#FF2A4B"
                strokeWidth="1"
                strokeOpacity={isHovered || granted ? "0.85" : "0.25"}
              />
              {/* Keyhole Core */}
              <circle
                cx="52"
                cy="48"
                r="6"
                stroke={isHovered || granted ? "#FF2A4B" : "#EAE3D2"}
                strokeWidth="1.5"
                strokeOpacity={isHovered || granted ? "0.95" : "0.5"}
              />
              <path
                d="M49.5 53.5L48 63H56L54.5 53.5"
                stroke={isHovered || granted ? "#FF2A4B" : "#EAE3D2"}
                strokeWidth="1.5"
                strokeLinejoin="round"
                strokeOpacity={isHovered || granted ? "0.95" : "0.5"}
              />
            </svg>
          )}
        </div>
      </div>

      {/* Bottom Directional Magnetic Action & Live Clearance State */}
      <div className="relative z-10 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
        <div className="font-mono text-xs tracking-[0.2em] uppercase">
          {granted ? (
            <span className={isTeal ? "text-bureau-teal font-semibold" : "text-bureau-red font-semibold"}>
              ACCESS GRANTED // DISPATCHING
            </span>
          ) : isScanning ? (
            <span className="text-bureau-paper animate-pulse">
              VERIFYING CLEARANCE...
            </span>
          ) : (
            <span
              className={`inline-flex items-center gap-3 font-semibold transition-all duration-300 ${
                isHovered
                  ? isTeal
                    ? "text-bureau-teal translate-x-1"
                    : "text-bureau-red translate-x-1"
                  : "text-bureau-paper"
              }`}
            >
              <span>{ctaLabel}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </span>
          )}
        </div>

        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-bureau-muted">
          {role === "AGENT" ? "DIRECT ENTRY" : "CIPHER AUTH"}
        </span>
      </div>
    </div>
  );
}

export function Door(props: PortalChamberProps) {
  return <ChamberSlot {...props} />;
}

export function PortalCorridor() {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  return (
    <div className="relative w-full">
      {/* Top full-bleed 1px hairline */}
      <div className="hairline-h w-full" />

      <div className="relative flex flex-col lg:flex-row items-stretch">
        {/* Left Corridor: Participant */}
        <ChamberSlot
          role="AGENT"
          title="ENTER AS PARTICIPANT"
          subtitle="Student Investigators & Field Teams"
          destination="/participant"
          description="Direct un-gated telemetry access for confirmed investigators. Monitor live Organiser dispatches, incident updates, and declassified round drops."
          clearanceLevel="PARTICIPANT CLEARANCE"
          accent="teal"
          caseNumber="PORTAL-01 // PARTICIPANT"
          ctaLabel="INITIATE PARTICIPANT ACCESS"
          isExpanded={hoveredSide === "left"}
          isCompressed={hoveredSide === "right"}
          onHoverChange={(h) => setHoveredSide(h ? "left" : null)}
        />

        {/* Center Glowing Vertical Seam + Crosshair Reticle (Desktop) / Hairline (Mobile) */}
        <div className="relative flex items-center justify-center lg:w-px">
          <div className="hairline-h w-full lg:hidden" />
          <div
            aria-hidden="true"
            className={`hidden lg:block w-px h-full transition-all duration-500 ${
              hoveredSide === "left"
                ? "bg-gradient-to-b from-transparent via-bureau-teal/65 to-transparent shadow-[0_0_16px_rgba(0,229,255,0.45)]"
                : hoveredSide === "right"
                ? "bg-gradient-to-b from-transparent via-bureau-red/65 to-transparent shadow-[0_0_16px_rgba(255,42,75,0.45)]"
                : "bg-gradient-to-b from-transparent via-white/15 to-transparent"
            }`}
          />

          {/* Central Crosshair Reticle */}
          <div
            aria-hidden="true"
            className={`hidden lg:flex absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 z-20 w-7 h-7 items-center justify-center transition-transform duration-500 ${
              hoveredSide ? "scale-125 rotate-45" : "scale-100"
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="8"
                stroke={
                  hoveredSide === "left"
                    ? "#00E5FF"
                    : hoveredSide === "right"
                    ? "#FF2A4B"
                    : "rgba(255,255,255,0.22)"
                }
                strokeWidth="0.9"
              />
              <path
                d="M12 1V6M12 18V23M1 12H6M18 12H23"
                stroke={
                  hoveredSide === "left"
                    ? "#00E5FF"
                    : hoveredSide === "right"
                    ? "#FF2A4B"
                    : "rgba(255,255,255,0.3)"
                }
                strokeWidth="1"
              />
              <circle
                cx="12"
                cy="12"
                r="1.5"
                fill={
                  hoveredSide === "left"
                    ? "#00E5FF"
                    : hoveredSide === "right"
                    ? "#FF2A4B"
                    : "#EAE3D2"
                }
              />
            </svg>
          </div>
        </div>

        {/* Right Corridor: Handler */}
        <ChamberSlot
          role="HANDLER"
          title="ENTER AS HANDLER"
          subtitle="Organisers & Game Masters"
          destination="/organiser/login"
          description="Level-5 authenticated command vault for GENE & SAT coordinators. Release sequential clues, issue critical directives, and govern live dispatches."
          clearanceLevel="LEVEL-5 GAME MASTER"
          accent="red"
          caseNumber="PORTAL-02 // HANDLER"
          ctaLabel="AUTHENTICATE HANDLER GATE"
          isExpanded={hoveredSide === "right"}
          isCompressed={hoveredSide === "left"}
          onHoverChange={(h) => setHoveredSide(h ? "right" : null)}
        />
      </div>

      {/* Bottom full-bleed 1px hairline */}
      <div className="hairline-h w-full" />
    </div>
  );
}

export default Door;
