"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Announcement } from "@/lib/store";
import { AnnouncementForm } from "@/components/AnnouncementForm";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import { playKeyTick, playAccessGrantedBeep } from "@/lib/audio";

export default function OrganiserDashboardPage() {
  const router = useRouter();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedbackToast, setFeedbackToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fetchDispatches = useCallback(async () => {
    try {
      const res = await fetch("/api/announcements", {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (res.ok) {
        const json = await res.json();
        setAnnouncements(json.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch dispatches:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDispatches();
  }, [fetchDispatches]);

  const handleLogout = async () => {
    playKeyTick();
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
    } catch {
      router.push("/");
    }
  };

  const handleDelete = async (id: string) => {
    playKeyTick();
    try {
      const res = await fetch(`/api/announcements?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedbackToast({
          type: "error",
          text: data.error || "EXPUNGEMENT PROTOCOL FAILED.",
        });
        return;
      }

      playAccessGrantedBeep();
      setFeedbackToast({
        type: "success",
        text: `DISPATCH ${id} EXPUNGED FROM OFFICIAL BUREAU LOGS.`,
      });
      fetchDispatches();
    } catch {
      setFeedbackToast({
        type: "error",
        text: "TELEMETRY FAILURE DURING DELETION SEQUENCE.",
      });
    }
  };

  const handleTogglePin = async (id: string) => {
    playKeyTick();
    try {
      const res = await fetch("/api/announcements", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedbackToast({
          type: "error",
          text: data.error || "PIN PROTOCOL FAILED.",
        });
        return;
      }

      playAccessGrantedBeep();
      setFeedbackToast({
        type: "success",
        text: data.message || "DISPATCH PIN STATE MODIFIED.",
      });
      fetchDispatches();
    } catch {
      setFeedbackToast({
        type: "error",
        text: "TELEMETRY FAILURE DURING PIN UPDATE.",
      });
    }
  };

  return (
    <div className="w-full min-h-screen pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      {/* Top Status & Clearances Rail */}
      <div className="max-w-7xl mx-auto mb-10 border-b border-white/[0.08] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            onClick={() => playKeyTick()}
            className="text-bureau-muted hover:text-bureau-teal transition-colors min-h-[40px] flex items-center"
          >
            ← INCIDENT HUB
          </Link>
          <span className="text-white/15">/</span>
          <span className="text-bureau-red font-semibold">
            HANDLER COMMAND TERMINAL
          </span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6">
          <span className="text-bureau-muted text-[10px]">
            CLEARANCE: <span className="text-bureau-teal font-semibold">LEVEL-5-HANDLER</span>
          </span>
          <button
            onClick={handleLogout}
            className="font-mono text-[11px] text-bureau-paper hover:text-bureau-red uppercase tracking-[0.2em] transition-colors py-1"
          >
            [ SECURE LOGOUT ]
          </button>
        </div>
      </div>

      {/* Main Handler Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="classified-stamp mb-3 text-[11px]">
              + THE MENTALIST // GAME MASTER COMMAND
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-bureau-paper font-semibold tracking-tight">
              Incident Dispatch Control
            </h1>
            <p className="font-sans text-sm sm:text-base text-bureau-muted mt-2 max-w-2xl leading-[1.68]">
              Broadcast live clue drops, emergency directives, and round transitions to investigator squads. Updates propagate immediately to all participant terminals.
            </p>
          </div>
          <div>
            <Link
              href="/participant"
              target="_blank"
              onClick={() => playKeyTick()}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-bureau-teal hover:underline"
            >
              <span>PREVIEW INVESTIGATOR FEED</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Action Toast */}
      {feedbackToast && (
        <div className="max-w-7xl mx-auto mb-8">
          <div
            role="alert"
            className={`py-3.5 px-4 border-l-2 font-mono text-xs tracking-[0.16em] flex items-center justify-between animate-fadeIn ${
              feedbackToast.type === "success"
                ? "border-bureau-teal bg-bureau-teal/[0.06] text-bureau-teal"
                : "border-bureau-red bg-bureau-red/[0.08] text-bureau-red"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="animate-pulse">■</span>
              <span>{feedbackToast.text}</span>
            </div>
            <button
              onClick={() => setFeedbackToast(null)}
              className="text-bureau-paper hover:underline uppercase text-[10px]"
            >
              [ DISMISS ]
            </button>
          </div>
        </div>
      )}

      {/* Section 1: Post New Intel Dispatch */}
      <div className="max-w-7xl mx-auto mb-16">
        <AnnouncementForm onSuccess={fetchDispatches} />
      </div>

      {/* Section 2: Active Dispatches Management */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between border-b border-white/[0.08] pb-4 mb-8">
          <div>
            <span className="font-mono text-[10px] uppercase text-bureau-teal tracking-[0.22em] block mb-1">
              MANAGEMENT ARCHIVE
            </span>
            <h2 className="font-serif text-3xl text-bureau-paper font-semibold">
              Active Dispatches ({announcements.length})
            </h2>
          </div>
          <button
            onClick={() => {
              playKeyTick();
              fetchDispatches();
            }}
            className="font-mono text-[11px] text-bureau-muted hover:text-bureau-teal uppercase tracking-[0.18em] py-1 transition-colors"
          >
            [ REFRESH FEED ]
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center font-mono text-xs tracking-[0.2em] text-bureau-muted animate-pulse">
            RETRIEVING DOSSIER INVENTORY...
          </div>
        ) : announcements.length === 0 ? (
          <div className="py-12 text-center font-mono text-xs text-bureau-muted">
            NO DISPATCH RECORDS FOUND IN ARCHIVE
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {announcements.map((dispatch) => (
              <AnnouncementCard
                key={dispatch.id}
                announcement={dispatch}
                isOrganiser={true}
                onDelete={handleDelete}
                onTogglePin={handleTogglePin}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
