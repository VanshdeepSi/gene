"use client";

import React, { useState } from "react";
import { Announcement } from "@/lib/store";
import { playKeyTick } from "@/lib/audio";

interface AnnouncementCardProps {
  announcement: Announcement;
  isOrganiser?: boolean;
  onDelete?: (id: string) => void;
  onTogglePin?: (id: string) => void;
}

function getRelativeTime(isoString: string): string {
  try {
    const now = Date.now();
    const past = new Date(isoString).getTime();
    const diffSec = Math.floor((now - past) / 1000);

    if (diffSec < 60) return "just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour}h ago`;
    const diffDays = Math.floor(diffHour / 24);
    if (diffDays < 30) return `${diffDays}d ago`;
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "recent";
  }
}

export function AnnouncementCard({
  announcement,
  isOrganiser = false,
  onDelete,
  onTogglePin,
}: AnnouncementCardProps) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [declassified, setDeclassified] = useState(false);

  const isUrgent = announcement.category === "Urgent";
  const isEvent = announcement.category === "Event";
  const isDeadline = announcement.category === "Deadline";

  const accentText = isUrgent
    ? "text-bureau-red"
    : isDeadline
    ? "text-bureau-amber"
    : isEvent
    ? "text-bureau-teal"
    : "text-bureau-muted";

  const leftBarColor = announcement.pinned
    ? "from-bureau-teal via-bureau-teal/60 to-transparent"
    : isUrgent
    ? "from-bureau-red via-bureau-red/60 to-transparent"
    : isDeadline
    ? "from-bureau-amber via-bureau-amber/50 to-transparent"
    : "from-white/30 via-white/10 to-transparent";

  return (
    <article className="group relative py-7 px-5 sm:px-7 border-t border-white/[0.08] bg-gradient-to-b from-white/[0.02] to-transparent transition-colors duration-300 hover:from-white/[0.035]">
      {/* Glowing Vertical Forensic Accent Edge (Left Hairline) */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b ${leftBarColor}`}
      />

      {/* Corner Registration Tick */}
      <span
        aria-hidden="true"
        className="absolute top-2 right-2 font-mono text-[10px] text-white/20"
      >
        +
      </span>

      {/* Top Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.06] font-mono text-[10px] tracking-[0.2em] uppercase">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`font-semibold ${accentText}`}>
            [{announcement.category}]
          </span>
          {announcement.pinned && (
            <span className="text-bureau-teal font-semibold">
              ● PINNED PRIORITY
            </span>
          )}
          {announcement.eventDate && (
            <span className="text-bureau-muted">
              TARGET: {announcement.eventDate}
            </span>
          )}
        </div>

        <div className="text-bureau-muted">
          DISPATCHED: {getRelativeTime(announcement.createdAt)}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-serif text-2xl sm:text-[1.65rem] text-bureau-paper font-semibold tracking-tight leading-snug mb-4">
        {announcement.title}
      </h3>

      {/* Declassified Redaction Bar Reveal */}
      <div className="relative font-sans text-sm text-bureau-paper-dark/95 leading-[1.7] mb-6 overflow-hidden min-h-[56px]">
        {!declassified && (
          <div
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setDeclassified(true);
                playKeyTick();
              }
            }}
            className="absolute inset-0 bg-[#05070A]/96 backdrop-blur-sm border-y border-bureau-teal/25 z-10 flex items-center px-4 cursor-pointer group/redact min-h-[48px]"
            onClick={() => {
              setDeclassified(true);
              playKeyTick();
            }}
          >
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-bureau-teal tracking-[0.2em] uppercase">
              <span className="animate-pulse flex-shrink-0">▶</span>
              <span className="group-hover/redact:underline">
                CLICK TO DECLASSIFY DISPATCH TELEMETRY
              </span>
            </div>
          </div>
        )}
        <p className="whitespace-pre-line">{announcement.message}</p>
      </div>

      {/* Footer Metadata & Organiser Actions */}
      <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-bureau-muted">
        <div className="truncate max-w-full">ID: {announcement.id}</div>

        {isOrganiser && (
          <div className="flex flex-wrap items-center gap-4">
            {onTogglePin && (
              <button
                type="button"
                onClick={() => onTogglePin(announcement.id)}
                className="hover:text-bureau-teal uppercase tracking-[0.18em] transition-colors py-1"
              >
                {announcement.pinned ? "[ UNPIN ]" : "[ PIN TO TOP ]"}
              </button>
            )}

            {onDelete && !showConfirmDelete && (
              <button
                type="button"
                onClick={() => setShowConfirmDelete(true)}
                className="hover:text-bureau-red uppercase tracking-[0.18em] text-bureau-red/80 transition-colors py-1"
              >
                [ EXPUNGE ]
              </button>
            )}

            {showConfirmDelete && (
              <div className="flex flex-wrap items-center gap-3 text-[10px]">
                <span className="text-bureau-red font-semibold">CONFIRM?</span>
                <button
                  type="button"
                  onClick={() => {
                    onDelete?.(announcement.id);
                    setShowConfirmDelete(false);
                  }}
                  className="text-white bg-bureau-red px-2.5 py-1 font-semibold uppercase hover:bg-red-600 transition-colors"
                >
                  YES, EXPUNGE
                </button>
                <button
                  type="button"
                  onClick={() => setShowConfirmDelete(false)}
                  className="text-bureau-paper uppercase hover:underline py-1"
                >
                  CANCEL
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default AnnouncementCard;
