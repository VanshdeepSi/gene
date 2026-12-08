import React from "react";
import Link from "next/link";
import { GeneLogo } from "@/components/GeneLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-24 text-center select-none relative overflow-hidden">
      <div className="absolute inset-0 forensic-grid opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full py-12 px-6 sm:px-10 border-t border-b border-white/[0.1]">
        <span aria-hidden="true" className="absolute top-2 left-0 font-mono text-[10px] text-white/25">+</span>
        <span aria-hidden="true" className="absolute top-2 right-0 font-mono text-[10px] text-white/25">+</span>
        <span aria-hidden="true" className="absolute bottom-2 left-0 font-mono text-[10px] text-white/25">+</span>
        <span aria-hidden="true" className="absolute bottom-2 right-0 font-mono text-[10px] text-white/25">+</span>

        <div className="mb-6 flex justify-center">
          <GeneLogo size={38} showWordmark={false} />
        </div>

        <div className="classified-stamp text-[11px] mb-4 justify-center">
          + ERROR 404 // CLASSIFIED VOID
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl text-bureau-paper font-semibold mb-4 tracking-tight">
          Case File Not Found
        </h1>

        <div className="h-px w-20 bg-bureau-red mx-auto mb-5" />

        <p className="font-sans text-sm text-bureau-muted mb-9 leading-[1.7]">
          The requested coordinate or case dossier does not exist in the Bureau central repository.
          It may have been expunged, redacted, or never transcribed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/"
            className="w-full sm:w-auto font-mono text-xs uppercase tracking-[0.2em] font-semibold bg-bureau-teal text-[#05070A] px-7 py-3.5 hover:bg-white transition-colors"
          >
            RETURN TO BUREAU →
          </Link>
          <Link
            href="/participant"
            className="w-full sm:w-auto font-mono text-xs uppercase tracking-[0.2em] text-bureau-paper hover:text-bureau-teal py-2 transition-colors"
          >
            AGENT DISPATCHES →
          </Link>
        </div>

        <div className="mt-10 pt-4 border-t border-white/[0.06] font-mono text-[10px] tracking-[0.18em] text-bureau-muted/70">
          LOGGED UNDER SECURITY ANOMALY #ERR-404-NULL
        </div>
      </div>
    </div>
  );
}
