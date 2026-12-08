"use client";

import React, { useState } from "react";
import { AnnouncementCategory } from "@/lib/store";
import { playKeyTick, playAccessGrantedBeep } from "@/lib/audio";

interface AnnouncementFormProps {
  onSuccess?: () => void;
}

export function AnnouncementForm({ onSuccess }: AnnouncementFormProps) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<AnnouncementCategory>("Event");
  const [eventDate, setEventDate] = useState("");
  const [pinned, setPinned] = useState(false);

  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage(null);

    const trimmedTitle = title.trim();
    const trimmedMessage = message.trim();

    if (!trimmedTitle) {
      setToastMessage({ type: "error", text: "DISPATCH REJECTED: TITLE CANNOT BE BLANK." });
      return;
    }
    if (trimmedTitle.length > 100) {
      setToastMessage({ type: "error", text: "TITLE EXCEEDS MAXIMUM 100 CHARACTER SPECIFICATION." });
      return;
    }
    if (!trimmedMessage) {
      setToastMessage({ type: "error", text: "DISPATCH REJECTED: MESSAGE BODY REQUIRED." });
      return;
    }
    if (trimmedMessage.length > 1000) {
      setToastMessage({ type: "error", text: "MESSAGE EXCEEDS MAXIMUM 1000 CHARACTER SPECIFICATION." });
      return;
    }

    setLoading(true);
    playKeyTick();

    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: trimmedTitle,
          message: trimmedMessage,
          category,
          eventDate: eventDate || undefined,
          pinned,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setToastMessage({
          type: "error",
          text: data.error || "TRANSMISSION REJECTED BY BUREAU REPOSITORY.",
        });
        return;
      }

      playAccessGrantedBeep();
      setToastMessage({
        type: "success",
        text: "DISPATCH LOGGED & BROADCAST TO FIELD AGENTS.",
      });

      setTitle("");
      setMessage("");
      setCategory("Event");
      setEventDate("");
      setPinned(false);

      if (onSuccess) {
        onSuccess();
      }
    } catch {
      setToastMessage({
        type: "error",
        text: "TELEMETRY COMM LINK FAILURE. PLEASE RETRY.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative py-8 sm:py-10 border-t border-b border-white/[0.08]">
      <span aria-hidden="true" className="hidden sm:block absolute top-2 left-0 font-mono text-[10px] text-white/25">+</span>
      <span aria-hidden="true" className="hidden sm:block absolute top-2 right-0 font-mono text-[10px] text-white/25">+</span>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-white/[0.06]">
        <div>
          <span className="font-mono text-[10px] uppercase text-bureau-red tracking-[0.24em] block mb-1.5">
            + HANDLER AUTHORIZED ENTRY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bureau-paper font-semibold tracking-tight">
            Post New Intel Dispatch
          </h2>
        </div>
        <div className="font-mono text-[10px] text-bureau-muted tracking-[0.2em] uppercase">
          SEC-FORM // DISPATCH-V2
        </div>
      </div>

      {/* Typewriter Toast Alert */}
      {toastMessage && (
        <div
          role="alert"
          className={`mb-8 py-3.5 px-4 border-l-2 font-mono text-xs tracking-[0.16em] flex items-center justify-between gap-4 animate-fadeIn ${
            toastMessage.type === "success"
              ? "border-bureau-teal bg-bureau-teal/[0.06] text-bureau-teal"
              : "border-bureau-red bg-bureau-red/[0.08] text-bureau-red"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="animate-pulse">■</span>
            <span>{toastMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-bureau-paper hover:underline uppercase text-[10px] flex-shrink-0"
          >
            [ DISMISS ]
          </button>
        </div>
      )}

      {/* Open Hairline Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <div className="flex items-center justify-between mb-2 font-mono text-[11px] text-bureau-paper tracking-[0.18em]">
            <label htmlFor="dispatch-title" className="uppercase">
              Dispatch Title *
            </label>
            <span className={`text-[10px] ${title.length > 90 ? "text-bureau-red" : "text-bureau-muted"}`}>
              {title.length} / 100
            </span>
          </div>
          <input
            id="dispatch-title"
            type="text"
            required
            maxLength={100}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              playKeyTick();
            }}
            placeholder="e.g. ROUND 2 UNLOCKED: CODON SEQUENCE VERIFIED"
            className="w-full bg-white/[0.02] border-b border-white/[0.14] px-3 py-3 min-h-[44px] text-base sm:text-sm text-bureau-paper placeholder-bureau-muted/40 font-sans focus:outline-none focus:border-bureau-teal transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
          <div>
            <label
              htmlFor="dispatch-category"
              className="block font-mono text-[11px] text-bureau-paper tracking-[0.18em] uppercase mb-2"
            >
              Category Classification *
            </label>
            <select
              id="dispatch-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as AnnouncementCategory);
                playKeyTick();
              }}
              className="w-full bg-[#070A0F] border-b border-white/[0.14] px-3 py-3 min-h-[44px] text-base sm:text-sm text-bureau-paper font-mono focus:outline-none focus:border-bureau-teal transition-colors"
            >
              <option value="Event">Event (Symposia &amp; Workshops)</option>
              <option value="Deadline">Deadline (Abstracts &amp; Submissions)</option>
              <option value="Urgent">Urgent (Immediate Protocol Alert)</option>
              <option value="General">General (General Briefing)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="dispatch-date"
              className="block font-mono text-[11px] text-bureau-paper tracking-[0.18em] uppercase mb-2"
            >
              Target Event Date (Optional)
            </label>
            <input
              id="dispatch-date"
              type="date"
              value={eventDate}
              onChange={(e) => {
                setEventDate(e.target.value);
                playKeyTick();
              }}
              className="w-full bg-[#070A0F] border-b border-white/[0.14] px-3 py-3 min-h-[44px] text-base sm:text-sm text-bureau-paper font-mono focus:outline-none focus:border-bureau-teal transition-colors"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2 font-mono text-[11px] text-bureau-paper tracking-[0.18em]">
            <label htmlFor="dispatch-message" className="uppercase">
              Intel Message Body *
            </label>
            <span className={`text-[10px] ${message.length > 900 ? "text-bureau-red" : "text-bureau-muted"}`}>
              {message.length} / 1000
            </span>
          </div>
          <textarea
            id="dispatch-message"
            required
            rows={4}
            maxLength={1000}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              playKeyTick();
            }}
            placeholder="Provide comprehensive briefing details, location parameters, and operative directives..."
            className="w-full bg-white/[0.02] border-b border-white/[0.14] p-3 text-base sm:text-sm text-bureau-paper placeholder-bureau-muted/40 font-sans leading-relaxed focus:outline-none focus:border-bureau-teal transition-colors resize-y"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
          <label
            htmlFor="dispatch-pinned"
            className="inline-flex items-center gap-3 font-mono text-xs text-bureau-paper select-none cursor-pointer tracking-[0.16em]"
          >
            <input
              id="dispatch-pinned"
              type="checkbox"
              checked={pinned}
              onChange={(e) => {
                setPinned(e.target.checked);
                playKeyTick();
              }}
              className="w-4 h-4 accent-bureau-teal"
            />
            <span>PIN DISPATCH TO TOP OF FEED</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto font-mono text-xs uppercase tracking-[0.22em] font-semibold bg-bureau-teal text-[#05070A] px-8 py-3.5 min-h-[46px] hover:bg-white transition-colors duration-200 disabled:opacity-50"
          >
            {loading ? "ENCRYPTING & BROADCASTING..." : "TRANSMIT INTEL DISPATCH →"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AnnouncementForm;
