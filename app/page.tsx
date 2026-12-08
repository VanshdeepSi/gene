import React from "react";
import { Hero } from "@/components/Hero";
import { ElectrophoresisDivider } from "@/components/ElectrophoresisDivider";
import { EventRounds } from "@/components/EventRounds";
import { MentalistMindReader } from "@/components/MentalistMindReader";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Asymmetric Noir Hero, Bio-Server Breach Canvas & Split-Chamber Portal Corridor */}
      <Hero />

      {/* 2. Borderless Living Cyber-Forensic Oscilloscope Telemetry Ribbon */}
      <ElectrophoresisDivider label="INCIDENT TELEMETRY STREAM // PACKET INJECTION TRACE #SAT51" />

      {/* 3. Interactive 5-Round Forensic Timeline & Protocol Dossier */}
      <EventRounds />

      {/* 4. Psycho-Deduction Ocular Calibration Stage (Open Obsidian Canvas) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bureau-teal mb-2">
                + PSYCHO-DEDUCTION TRIAL // THE MENTALIST CHALLENGE
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-bureau-paper font-semibold tracking-tight leading-[1.05]">
                Can You Outthink The Mentalist?
              </h2>
            </div>
            <p className="font-sans text-sm text-bureau-muted max-w-md leading-[1.65]">
              Before entering the crime scene, test your focus against the Bureau&apos;s saccade and cursor friction calibration.
            </p>
          </div>

          <MentalistMindReader />
        </div>
      </section>
    </div>
  );
}
