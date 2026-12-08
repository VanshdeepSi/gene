"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GeneLogo } from "./GeneLogo";
import { initAudioPreference, isAudioEnabled, setAudioEnabled, playKeyTick } from "@/lib/audio";

export function Navbar() {
  const [audioOn, setAudioOn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const magneticRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const initial = initAudioPreference();
    setAudioOn(initial);

    const handleToggle = () => {
      setAudioOn(isAudioEnabled());
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    window.addEventListener("gene_audio_toggle", handleToggle);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("gene_audio_toggle", handleToggle);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleSound = () => {
    const nextState = !audioOn;
    setAudioEnabled(nextState);
    setAudioOn(nextState);
    if (nextState) {
      playKeyTick();
    }
  };

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!magneticRef.current) return;
    const rect = magneticRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    magneticRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (!magneticRef.current) return;
    magneticRef.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#05070A]/80 backdrop-blur-md"
          : "bg-gradient-to-b from-[#05070A]/85 via-[#05070A]/45 to-transparent backdrop-blur-[4px]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-bureau-teal flex-shrink-0"
          onClick={() => playKeyTick()}
        >
          <GeneLogo size={28} />
        </Link>

        {/* Center Navigation Telemetry */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.2em] text-bureau-muted uppercase">
          <Link
            href="/"
            onClick={() => playKeyTick()}
            className="group relative py-1 hover:text-bureau-paper transition-colors whitespace-nowrap"
          >
            <span>{"//"} INCIDENT</span>
            <span className="absolute inset-x-0 -bottom-0.5 h-px bg-bureau-teal scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Link>
          <Link
            href="/#rounds"
            onClick={() => playKeyTick()}
            className="group relative py-1 hover:text-bureau-paper transition-colors whitespace-nowrap"
          >
            <span>{"//"} 5 ROUNDS</span>
            <span className="absolute inset-x-0 -bottom-0.5 h-px bg-bureau-teal scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Link>
        </nav>

        {/* Right Controls: SFX Waveform, Handler Gate, Magnetic Participant Portal */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* SFX Toggle with Live Waveform */}
          <button
            onClick={toggleSound}
            aria-label={`Toggle typing audio ticks (currently ${audioOn ? "active" : "muted"})`}
            title={`Audio Clicks: ${audioOn ? "ON" : "OFF"}`}
            className={`group flex items-center justify-center gap-2 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-[36px] px-2 sm:px-1 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-bureau-teal ${
              audioOn ? "text-bureau-teal" : "text-bureau-muted hover:text-bureau-paper"
            }`}
          >
            {/* Tiny Live Waveform SVG */}
            <svg
              width="14"
              height="12"
              viewBox="0 0 14 12"
              fill="none"
              aria-hidden="true"
              className="flex-shrink-0"
            >
              <rect
                x="1"
                y={audioOn ? "3" : "5.5"}
                width="1.5"
                height={audioOn ? "6" : "1.5"}
                fill="currentColor"
                className={audioOn ? "animate-pulse" : ""}
              />
              <rect
                x="4.5"
                y={audioOn ? "1" : "5.5"}
                width="1.5"
                height={audioOn ? "10" : "1.5"}
                fill="currentColor"
                className={audioOn ? "animate-pulse [animation-delay:120ms]" : ""}
              />
              <rect
                x="8"
                y={audioOn ? "2.5" : "5.5"}
                width="1.5"
                height={audioOn ? "7" : "1.5"}
                fill="currentColor"
                className={audioOn ? "animate-pulse [animation-delay:240ms]" : ""}
              />
              <rect
                x="11.5"
                y={audioOn ? "4" : "5.5"}
                width="1.5"
                height={audioOn ? "4" : "1.5"}
                fill="currentColor"
                className={audioOn ? "animate-pulse [animation-delay:360ms]" : ""}
              />
            </svg>
            <span className="hidden sm:inline">{audioOn ? "SFX" : "MUTE"}</span>
          </button>

          <span className="hidden sm:block h-3.5 w-px bg-white/10" aria-hidden="true" />

          {/* Handler Gate Link (borderless crimson accent) */}
          <Link
            href="/organiser/login"
            onClick={() => playKeyTick()}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-bureau-muted hover:text-bureau-red transition-colors whitespace-nowrap py-1"
          >
            <span className="w-1 h-1 rounded-full bg-bureau-red/70" />
            <span>HANDLER GATE</span>
          </Link>

          {/* Sleek Magnetic Participant Portal CTA (borderless with pulsing cyan status dot) */}
          <Link
            ref={magneticRef}
            href="/participant"
            onClick={() => playKeyTick()}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            className="hidden md:inline-flex group relative items-center gap-2.5 py-2 px-1 font-mono text-[11px] tracking-[0.2em] uppercase text-bureau-paper hover:text-bureau-teal transition-all duration-200 will-change-transform whitespace-nowrap"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bureau-teal opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-bureau-teal shadow-[0_0_8px_#00E5FF]" />
            </span>
            <span className="font-semibold">PARTICIPANT PORTAL</span>
            <span className="text-bureau-teal transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
            <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-bureau-teal/70 via-bureau-teal to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              playKeyTick();
            }}
            aria-label="Toggle mobile menu"
            className="md:hidden font-mono text-sm text-bureau-paper w-11 h-11 flex items-center justify-center active:text-bureau-teal transition-colors"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Bottom Hairline Fade */}
      <div className="hairline-h w-full opacity-75" />

      {/* Mobile Borderless Sheet Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#05070A]/96 backdrop-blur-xl px-5 py-4 space-y-1 font-mono text-xs tracking-[0.2em] uppercase animate-fadeIn">
          <Link
            href="/"
            onClick={() => {
              setMobileMenuOpen(false);
              playKeyTick();
            }}
            className="flex items-center justify-between text-bureau-paper hover:text-bureau-teal py-3.5 border-b border-white/[0.06] min-h-[48px]"
          >
            <span>{"//"} INCIDENT OVERVIEW</span>
            <span className="text-bureau-muted">00</span>
          </Link>
          <Link
            href="/#rounds"
            onClick={() => {
              setMobileMenuOpen(false);
              playKeyTick();
            }}
            className="flex items-center justify-between text-bureau-paper hover:text-bureau-teal py-3.5 border-b border-white/[0.06] min-h-[48px]"
          >
            <span>{"//"} 5 INVESTIGATION ROUNDS</span>
            <span className="text-bureau-muted">01–05</span>
          </Link>
          <Link
            href="/participant"
            onClick={() => {
              setMobileMenuOpen(false);
              playKeyTick();
            }}
            className="flex items-center justify-between text-bureau-teal font-semibold py-3.5 border-b border-white/[0.06] min-h-[48px]"
          >
            <span className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-bureau-teal animate-pulse" />
              <span>PARTICIPANT PORTAL</span>
            </span>
            <span>→</span>
          </Link>
          <Link
            href="/organiser/login"
            onClick={() => {
              setMobileMenuOpen(false);
              playKeyTick();
            }}
            className="flex items-center justify-between text-bureau-red font-semibold py-3.5 min-h-[48px]"
          >
            <span className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-bureau-red" />
              <span>HANDLER GATE</span>
            </span>
            <span>→</span>
          </Link>
          <div className="hairline-h pt-2" />
        </div>
      )}
    </header>
  );
}

export default Navbar;
