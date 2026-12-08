"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Announcement } from "@/lib/store";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import { INVESTIGATION_ROUNDS, EVENT_DETAILS, SCORING_RUBRIC } from "@/data/events";
import { playKeyTick } from "@/lib/audio";

export default function ParticipantPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [filterCategory, setFilterCategory] = useState<string>("ALL");

  const fetchDispatches = useCallback(async () => {
    try {
      const res = await fetch("/api/announcements", {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (res.ok) {
        const json = await res.json();
        setAnnouncements(json.data || []);
        setLastUpdated(
          new Date().toLocaleTimeString("en-US", {
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
      }
    } catch (err) {
      console.error("Failed to fetch announcements:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDispatches();
    const interval = setInterval(() => {
      fetchDispatches();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchDispatches]);

  const filteredAnnouncements = announcements.filter((item) => {
    if (filterCategory === "ALL") return true;
    return item.category === filterCategory;
  });

  return (
    <div className="w-full min-h-screen pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      {/* Top Status & Telemetry Rail */}
      <div className="max-w-7xl mx-auto mb-10 border-b border-white/[0.08] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            onClick={() => playKeyTick()}
            className="text-bureau-muted hover:text-bureau-teal transition-colors"
          >
            ← INCIDENT MAIN
          </Link>
          <span className="text-white/15">/</span>
          <span className="text-bureau-teal font-semibold">
            PARTICIPANT COMMAND TERMINAL
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-bureau-muted text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-bureau-teal animate-pulse" />
            <span>ORGANISER BROADCAST: AUTO-SYNC (30S)</span>
          </div>
          {lastUpdated && (
            <>
              <span className="text-white/15">|</span>
              <span>SYNCED: {lastUpdated} IST</span>
            </>
          )}
        </div>
      </div>

      {/* Main Editorial Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3 font-mono text-[10px] tracking-[0.22em] uppercase">
          <span className="text-bureau-teal font-semibold">
            {EVENT_DETAILS.title}
          </span>
          <span className="text-white/15">·</span>
          <span className="text-bureau-amber">
            {EVENT_DETAILS.venue}
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl text-bureau-paper font-semibold tracking-tight leading-[1.03] mb-4">
          Live Clue &amp; Incident Dispatches
        </h1>
        <p className="font-sans text-sm sm:text-base text-bureau-muted max-w-3xl leading-[1.7]">
          Official telemetry broadcasts, clue releases, and round commencement alerts released live by Game Masters and Organisers. Click any redaction bar to declassify encrypted intelligence.
        </p>

        {/* Underline Category Filter Tabs (No Boxy Buttons) */}
        <div className="flex items-center gap-6 sm:gap-8 mt-8 border-b border-white/[0.08] font-mono text-[11px] tracking-[0.2em] overflow-x-auto no-scrollbar">
          {["ALL", "Urgent", "Event", "Deadline", "General"].map((cat) => {
            const active = filterCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setFilterCategory(cat);
                  playKeyTick();
                }}
                className={`relative pb-3 pt-2 min-h-[42px] whitespace-nowrap uppercase transition-colors flex-shrink-0 ${
                  active
                    ? "text-bureau-teal font-semibold"
                    : "text-bureau-muted hover:text-bureau-paper"
                }`}
              >
                {cat === "ALL" ? "ALL TRANSMISSIONS" : cat}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-bureau-teal shadow-[0_0_10px_#00E5FF]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Live Dispatches Feed */}
      <section className="max-w-7xl mx-auto mb-20">
        {loading ? (
          <div className="py-16 text-center font-mono text-xs tracking-[0.22em] uppercase text-bureau-muted animate-pulse">
            INTERCEPTING ORGANISER CLUE FREQUENCY...
          </div>
        ) : filteredAnnouncements.length === 0 ? (
          <div className="py-16 border-t border-b border-white/[0.08] text-center">
            <div className="classified-stamp mb-4 text-[11px] justify-center">
              + STANDBY FOR CLUES
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-bureau-paper font-semibold mb-2">
              NO ACTIVE CASES. THE CITY IS QUIET... FOR NOW.
            </h3>
            <p className="font-sans text-sm text-bureau-muted max-w-md mx-auto leading-relaxed">
              No unresolved telemetry dispatches match this filter. Handlers are monitoring background cyber channels.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {filteredAnnouncements.map((dispatch) => (
              <AnnouncementCard
                key={dispatch.id}
                announcement={dispatch}
                isOrganiser={false}
              />
            ))}
          </div>
        )}
      </section>

      {/* 2. Open Incident Briefing Dossier */}
      <section className="max-w-7xl mx-auto mb-20 pt-14 border-t border-white/[0.08] relative">
        <div className="classified-stamp text-[10px] mb-3">
          + TOP SECRET // CASE FILE // {EVENT_DETAILS.codeName}
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-bureau-paper font-semibold tracking-tight mb-4">
          Incident Briefing: Asterion Lab Breach
        </h2>
        <p className="font-sans text-sm sm:text-base text-bureau-paper-dark/90 leading-[1.72] max-w-4xl mb-10">
          {EVENT_DETAILS.incidentOverview}
        </p>

        {/* Unboxed Horizontal Ledger */}
        <div className="hairline-h w-full" />
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          <div className="py-5 sm:pr-6">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted block mb-1">
              STOLEN ASSET
            </span>
            <span className="font-mono text-sm sm:text-base text-bureau-teal font-semibold break-all">
              {EVENT_DETAILS.stolenAsset}
            </span>
          </div>
          <div className="py-5 sm:px-6">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted block mb-1">
              INCIDENT DATE
            </span>
            <span className="font-serif text-xl text-bureau-paper font-semibold">
              {EVENT_DETAILS.date}
            </span>
          </div>
          <div className="py-5 sm:px-6">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted block mb-1">
              COMPETITION VENUE
            </span>
            <span className="font-serif text-xl text-bureau-paper font-semibold">
              LP105 // TIET
            </span>
          </div>
          <div className="py-5 sm:pl-6">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-bureau-muted block mb-1">
              PRIZE POOL
            </span>
            <span className="font-serif text-xl text-bureau-amber font-semibold">
              ₹5,000 + MERIT CERTS
            </span>
          </div>
        </div>
        <div className="hairline-h w-full" />
      </section>

      {/* 3. Open 5-Rounds Investigation Playbook & Rubric (Zero Cramped Cards) */}
      <section className="max-w-7xl mx-auto mb-20 pt-14 border-t border-white/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bureau-teal mb-1.5">
              + COMPETITION STAGES // 5 ROUNDS
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-bureau-paper font-semibold tracking-tight">
              Investigation Rounds Playbook
            </h2>
            <p className="font-sans text-sm text-bureau-muted mt-1.5 max-w-2xl leading-relaxed">
              Teams advance sequentially across five forensic, cryptographic, profiling, timeline, and tribunal stages.
            </p>
          </div>
          <div className="font-mono text-xs text-bureau-muted flex items-center gap-6">
            <span>
              RUNTIME: <strong className="text-bureau-teal">{EVENT_DETAILS.runtime}</strong>
            </span>
            <span>
              SCORE: <strong className="text-bureau-amber">{EVENT_DETAILS.totalScore}</strong>
            </span>
          </div>
        </div>

        {/* Clean Borderless Editorial Rows */}
        <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
          {INVESTIGATION_ROUNDS.map((r, idx) => {
            const rubric = SCORING_RUBRIC[idx];
            return (
              <div
                key={r.roundNumber}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <div className="lg:col-span-3">
                  <div className="font-mono text-[11px] text-bureau-teal tracking-[0.2em] uppercase font-semibold mb-1">
                    ROUND 0{r.roundNumber} · {r.duration} · {r.points} PTS
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-bureau-paper font-semibold">
                    {r.title}
                  </h3>
                  <div className="font-mono text-[10px] text-bureau-muted uppercase tracking-wider mt-1">
                    {r.codeName}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-sans text-sm text-bureau-paper-dark/90 leading-[1.68]">
                    {r.objective}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-white/[0.06] lg:pl-6">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-bureau-muted block">
                      EXPECTED OUTPUT
                    </span>
                    <span className="font-mono text-xs text-bureau-teal">
                      {r.teamOutput}
                    </span>
                  </div>
                  {rubric && (
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-bureau-amber block">
                        SCORING RUBRIC
                      </span>
                      <span className="font-sans text-xs text-bureau-muted leading-snug block">
                        {rubric.breakdown}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Open Field Team Coordination Desk */}
      <section className="max-w-7xl mx-auto pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h3 className="font-serif text-2xl sm:text-3xl text-bureau-paper font-semibold mb-1.5">
            Field Team Coordination Desk
          </h3>
          <p className="font-sans text-sm text-bureau-muted leading-[1.68]">
            For on-site dispute resolution, laptop power requisitions, or judge tribunal clarification, approach the Game Master desk at LP105 or email{" "}
            <a href="mailto:gene@thapar.edu" className="text-bureau-teal hover:underline font-mono text-xs">
              gene@thapar.edu
            </a>.
          </p>
        </div>

        <Link
          href="/organiser/login"
          onClick={() => playKeyTick()}
          className="font-mono text-xs uppercase tracking-[0.2em] text-bureau-red hover:text-white transition-colors inline-flex items-center gap-2 py-2 flex-shrink-0"
        >
          <span>HANDLER GATE</span>
          <span>→</span>
        </Link>
      </section>
    </div>
  );
}
