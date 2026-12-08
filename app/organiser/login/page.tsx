"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GeneLogo } from "@/components/GeneLogo";
import { playKeyTick, playAccessGrantedBeep } from "@/lib/audio";

export default function OrganiserLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [accessGranted, setAccessGranted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setErrorText(null);
    setLoading(true);
    playKeyTick();

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setShake(true);
        setTimeout(() => setShake(false), 600);
        setErrorText(data.error || "ACCESS DENIED: CIPHER REJECTED");
        return;
      }

      setAccessGranted(true);
      playAccessGrantedBeep();
      setTimeout(() => {
        router.push("/organiser");
      }, 600);
    } catch {
      setErrorText("COMMUNICATION BREACH: UNABLE TO CONTACT VAULT GATE.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-24 relative overflow-hidden select-none">
      {/* Ambient Concentric Cipher Reticle Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg viewBox="0 0 600 600" fill="none" className="w-[520px] h-[520px] opacity-35">
          <circle
            cx="300"
            cy="300"
            r="260"
            stroke={accessGranted ? "#00E5FF" : "#FF2A4B"}
            strokeOpacity="0.22"
            strokeDasharray="8 10"
            className="origin-center animate-spin-slow"
          />
          <circle
            cx="300"
            cy="300"
            r="190"
            stroke="rgba(255,255,255,0.06)"
          />
          <line x1="300" y1="20" x2="300" y2="580" stroke="rgba(255,255,255,0.03)" />
          <line x1="20" y1="300" x2="580" y2="300" stroke="rgba(255,255,255,0.03)" />
        </svg>
      </div>

      {/* Return Navigation Rail */}
      <div className="w-full max-w-md mx-auto mb-6 z-20 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase">
        <Link
          href="/"
          onClick={() => playKeyTick()}
          className="text-bureau-muted hover:text-bureau-teal flex items-center gap-2 transition-colors min-h-[44px]"
        >
          <span>←</span>
          <span>RETURN TO INCIDENT HUB</span>
        </Link>
        <span className="text-[10px] text-bureau-red">SECURE ENCLAVE</span>
      </div>

      {/* Open Borderless Floating Enclave (Corner + Registration Ticks) */}
      <div
        className={`relative z-10 max-w-md w-full py-10 px-6 sm:px-8 border-t border-b transition-all duration-300 ${
          shake
            ? "border-bureau-red animate-glitch"
            : accessGranted
            ? "border-bureau-teal"
            : "border-white/[0.12]"
        }`}
      >
        <span aria-hidden="true" className="absolute top-2 left-0 font-mono text-[10px] text-white/30">+</span>
        <span aria-hidden="true" className="absolute top-2 right-0 font-mono text-[10px] text-white/30">+</span>
        <span aria-hidden="true" className="absolute bottom-2 left-0 font-mono text-[10px] text-white/30">+</span>
        <span aria-hidden="true" className="absolute bottom-2 right-0 font-mono text-[10px] text-white/30">+</span>

        <div className="flex flex-col items-center text-center mb-8">
          <GeneLogo size={38} showWordmark={false} />
          <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-bureau-red font-semibold">
            THE MENTALIST // GAME MASTER GATE
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-bureau-paper font-semibold mt-1.5 tracking-tight">
            Handler Verification
          </h1>
          <p className="font-sans text-sm text-bureau-muted mt-2.5 leading-[1.65]">
            Authorized GENE and SAT coordinators must provide the designated cipher key to broadcast live clues and control incident telemetry.
          </p>
        </div>

        {/* Error Alert */}
        {errorText && (
          <div
            role="alert"
            className="mb-6 py-3 px-4 border-l-2 border-bureau-red bg-bureau-red/10 text-bureau-red font-mono text-xs tracking-[0.14em] flex items-center gap-2 animate-pulse"
          >
            <span>[!]</span>
            <span>{errorText}</span>
          </div>
        )}

        {/* Access Granted Alert */}
        {accessGranted && (
          <div
            role="status"
            className="mb-6 py-3 px-4 border-l-2 border-bureau-teal bg-bureau-teal/10 text-bureau-teal font-mono text-xs tracking-[0.14em] flex items-center gap-2"
          >
            <span>[✔]</span>
            <span>CLEARANCE VERIFIED. OPENING VAULT...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="handler-password"
              className="block font-mono text-[11px] text-bureau-paper tracking-[0.2em] uppercase mb-2"
            >
              Master Access Cipher *
            </label>
            <div className="relative">
              <input
                id="handler-password"
                type={showPassword ? "text" : "password"}
                required
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  playKeyTick();
                }}
                placeholder="Enter Bureau cipher..."
                className="w-full bg-white/[0.02] border-b border-white/[0.16] pl-3 pr-16 py-3.5 text-base sm:text-sm text-bureau-paper placeholder-bureau-muted/40 font-mono tracking-widest focus:outline-none focus:border-bureau-red transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[10px] text-bureau-muted hover:text-bureau-paper uppercase tracking-wider px-3 min-h-[44px] flex items-center justify-center"
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-bureau-muted">
              <span>TIMING-SAFE EQUALITY</span>
              <span>RATE-LIMITED (5 TRIES)</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || accessGranted}
            className="w-full font-mono text-xs uppercase tracking-[0.22em] font-semibold bg-bureau-red text-white py-3.5 min-h-[48px] flex items-center justify-center hover:bg-red-600 active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {loading
              ? "DECRYPTING KEY MATRIX..."
              : accessGranted
              ? "ACCESS AUTHORIZED →"
              : "VERIFY HANDLER IDENTITY →"}
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-white/[0.06] text-center font-mono text-[10px] tracking-[0.16em] text-bureau-muted/80 leading-relaxed">
          UNAUTHORIZED ACCESS ATTEMPTS LOGGED BY FORENSIC IP TELEMETRY.
        </div>
      </div>
    </div>
  );
}
