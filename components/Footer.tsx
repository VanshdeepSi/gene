"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { playKeyTick } from "@/lib/audio";

export function Footer() {
  return (
    <footer className="relative w-full bg-[#05070A] text-bureau-muted pt-16 pb-12 px-4 sm:px-6 lg:px-10 select-none">
      <div className="hairline-h w-full mb-14" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10 pb-12 border-b border-white/[0.08]">
        <div className="space-y-5 max-w-xl">
          {/* Borderless Real Logos Lockup */}
          <div className="flex items-center gap-4">
            <Image
              src="/assets/saturnalia51-logo.png"
              alt="Saturnalia 51 (2026)"
              width={46}
              height={36}
              className="object-contain opacity-90"
            />
            <span className="h-5 w-px bg-white/15" aria-hidden="true" />
            <Image
              src="/assets/gene-logo.png"
              alt="GENE Society"
              width={32}
              height={32}
              className="object-contain opacity-90"
            />
            <span className="h-5 w-px bg-white/15" aria-hidden="true" />
            <Image
              src="/assets/thapar-logo.png"
              alt="Thapar Institute"
              width={26}
              height={26}
              className="object-contain opacity-85"
            />
          </div>

          <div>
            <h4 className="font-serif text-2xl sm:text-3xl text-bureau-paper font-semibold tracking-tight">
              The Mentalist: Digital Deception
            </h4>
            <p className="font-sans text-sm text-bureau-muted leading-[1.68] mt-2">
              A story-driven cyber investigation challenge hosted by{" "}
              <strong className="text-bureau-paper font-medium">GENE</strong> (Genesis &amp; Engineering of Neo Environment) with{" "}
              <strong className="text-bureau-paper font-medium">SAT</strong> for{" "}
              <strong className="text-bureau-paper font-medium">Saturnalia &apos;51 (2026)</strong> at Thapar Institute of Engineering and Technology, Patiala.
            </p>
          </div>

          <div className="font-mono text-[11px] text-bureau-muted tracking-[0.18em] uppercase">
            DISPATCH CORRESPONDENCE:{" "}
            <a
              href="mailto:gene@thapar.edu"
              className="text-bureau-teal hover:underline"
            >
              gene@thapar.edu
            </a>
          </div>
        </div>

        {/* Unboxed Archival Stamp & Direct Portal Link */}
        <div className="flex flex-col items-start md:items-end gap-2.5">
          <div className="classified-stamp text-[11px]">
            + ARCHIVE #TIET-SAT51-MDD-2026
          </div>
          <div className="font-mono text-[10px] text-bureau-muted/80 tracking-[0.2em] uppercase">
            VENUE: LP105 // ASTERION LAB // 23 NOV 2026
          </div>
          <Link
            href="/participant"
            onClick={() => playKeyTick()}
            className="font-mono text-xs tracking-[0.2em] uppercase text-bureau-teal hover:text-white transition-colors inline-flex items-center gap-2 mt-2"
          >
            <span>PARTICIPANT INVESTIGATION DOSSIER</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-7 flex flex-col sm:flex-row items-center justify-between font-mono text-[10px] text-bureau-muted/70 tracking-[0.2em] uppercase gap-4">
        <div>
          © 2026 THE MENTALIST // GENE × SATURNALIA &apos;51 // TIET PATIALA
        </div>
        <div className="flex items-center gap-6">
          <Link href="/participant" className="hover:text-bureau-teal transition-colors">
            INVESTIGATOR PORTAL
          </Link>
          <Link href="/organiser/login" className="hover:text-bureau-red transition-colors">
            HANDLER GATE
          </Link>
          <a href="#top" className="hover:text-bureau-paper transition-colors">
            ▲ TOP
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
