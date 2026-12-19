"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface RsvpEvent {
  id: string;
  name: string;
  time: string;
}

const DEFAULT_EVENTS: RsvpEvent[] = [
  { id: "haldi", name: "HALDI CEREMONY", time: "11:00 AM" },
  { id: "wedding", name: "WEDDING VOWS", time: "04:00 PM" },
  { id: "reception", name: "GRAND RECEPTION", time: "07:00 PM" },
];

interface RsvpSectionProps {
  events?: RsvpEvent[];
}

/**
 * Phase 7: RSVP Section ("SAVE THE DATE" / "WE'D LOVE TO CELEBRATE WITH YOU")
 * Matches the live Southern Serenade InviteQRSVP component styling, colors,
 * typography, interactive states, validation, and Framer Motion transitions exactly.
 */
export function RsvpSection({ events = DEFAULT_EVENTS }: RsvpSectionProps) {
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    events.map((e) => e.id)
  );
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // keep at least 1 selected
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setError("Please enter your full name.");
      return;
    }
    setError("");
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const handleEditAgain = () => {
    setSubmitted(false);
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#F8F3EA]">
      {/* Shared warm ivory parchment with top & bottom damask crests */}
      <Image
        src="/images/moments-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 480px"
        className="pointer-events-none z-0 object-cover object-center"
      />

      <section
        id="rsvp"
        aria-label="RSVP - Southern Serenade"
        className="relative z-10 flex min-h-[100svh] w-full select-none flex-col items-center justify-center px-4 py-16 sm:px-6 md:py-24"
      >
        <div className="mx-auto w-full max-w-[480px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[32px] border border-[#C5A059]/50 bg-[#FAF4EB] p-6 shadow-[0_16px_40px_rgba(115,25,36,0.08)] backdrop-blur-xl transition-all sm:p-10"
          >
            {/* Header Block */}
            <div className="mb-6 text-center">
              <p className="mb-2 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.25em] text-[#731924]/85 uppercase">
                SAVE THE DATE
              </p>

              <h2 className="mb-2 font-[family-name:var(--font-cinzel)] text-2xl font-bold leading-snug tracking-wider text-[#731924] uppercase sm:text-[28px]">
                WE&apos;D LOVE TO CELEBRATE WITH YOU
              </h2>

              <p className="mx-auto mb-3 max-w-xs font-[family-name:var(--font-cormorant)] text-xs leading-relaxed text-[#731924]/85 sm:max-w-sm sm:text-[13px]">
                Please let us know if you will be able to join our celebration.
              </p>

              {/* Mini Heart Divider */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3 opacity-60"
              >
                <div className="h-[1px] w-12 bg-[#C5A059]/35" />
                <span className="text-xs text-[#731924]">♥</span>
                <div className="h-[1px] w-12 bg-[#C5A059]/35" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center text-xs font-medium text-rose-700">
                      {error}
                    </div>
                  )}

                  {/* A. Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="rsvp-full-name"
                      className="block font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-wider text-[#731924] uppercase"
                    >
                      YOUR FULL NAME <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="rsvp-full-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#C5A059]/45 bg-[#FAF4EB] px-4 py-3 font-[family-name:var(--font-cormorant)] text-xs font-medium text-[#731924] transition-all outline-none placeholder:text-[#731924]/40 focus:border-[#731924] sm:text-sm"
                    />
                  </div>

                  {/* B. Attendance Toggle */}
                  <div className="space-y-1.5">
                    <p className="block font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-wider text-[#731924] uppercase">
                      WILL YOU BE ATTENDING?{" "}
                      <span className="text-rose-400">*</span>
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAttendance("yes")}
                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-wider uppercase transition-all sm:text-xs ${
                          attendance === "yes"
                            ? "border-[#731924] bg-[#731924] text-white"
                            : "border-[#C5A059]/40 bg-[#F3EAE0] text-[#731924]/90 hover:border-[#731924]"
                        }`}
                      >
                        <span aria-hidden="true">✦</span>
                        <span>JOYFULLY ACCEPT</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setAttendance("no")}
                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-wider uppercase transition-all sm:text-xs ${
                          attendance === "no"
                            ? "border-[#731924] bg-[#731924] text-white"
                            : "border-[#C5A059]/40 bg-[#F3EAE0] text-[#731924]/90 hover:border-[#731924]"
                        }`}
                      >
                        <span aria-hidden="true">—</span>
                        <span>REGRETFULLY DECLINE</span>
                      </button>
                    </div>
                  </div>

                  {/* C & D. Guest Counter + Event Checkboxes (animated hide/show) */}
                  <AnimatePresence initial={false}>
                    {attendance === "yes" && (
                      <motion.div
                        key="attending-details"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4 overflow-hidden"
                      >
                        {/* C. Guest Counter */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase">
                            <span className="font-[family-name:var(--font-cinzel)] text-[#731924]">
                              TOTAL GUESTS ATTENDING
                            </span>
                            <span className="font-[family-name:var(--font-cormorant)] text-[10px] font-semibold tracking-wider text-[#731924]/85">
                              {guestCount === 1
                                ? "1 GUEST (JUST YOU)"
                                : `${guestCount} GUESTS (YOU + ${guestCount - 1})`}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              aria-label="Decrease guests"
                              onClick={() =>
                                setGuestCount((prev) => Math.max(1, prev - 1))
                              }
                              className="h-11 w-12 cursor-pointer rounded-2xl border border-[#C5A059]/60 bg-[#FAF4EB] text-base font-bold text-[#731924] transition-all hover:bg-[#731924]/10"
                            >
                              -
                            </button>

                            <div className="flex-1 rounded-2xl border border-[#C5A059]/45 bg-[#FAF4EB] py-2.5 text-center font-[family-name:var(--font-cinzel)] text-xs font-bold tracking-wider text-[#731924] uppercase sm:text-sm">
                              {guestCount}{" "}
                              {guestCount === 1 ? "GUEST" : "GUESTS"}
                            </div>

                            <button
                              type="button"
                              aria-label="Increase guests"
                              onClick={() =>
                                setGuestCount((prev) => Math.min(10, prev + 1))
                              }
                              className="h-11 w-12 cursor-pointer rounded-2xl border border-[#C5A059]/60 bg-[#FAF4EB] text-base font-bold text-[#731924] transition-all hover:bg-[#731924]/10"
                            >
                              +
                            </button>
                          </div>

                          <p className="text-center text-[10px] italic text-neutral-400">
                            * Includes yourself and any accompanying family /
                            plus-one
                          </p>
                        </div>

                        {/* D. Event Checkboxes */}
                        <div className="space-y-1.5">
                          <p className="block font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-wider text-[#731924] uppercase">
                            SELECT EVENTS YOU WILL ATTEND
                          </p>

                          <div className="space-y-2">
                            {events.map((ev) => {
                              const isSelected = selectedEvents.includes(ev.id);
                              return (
                                <div
                                  key={ev.id}
                                  role="checkbox"
                                  tabIndex={0}
                                  aria-checked={isSelected}
                                  onClick={() => toggleEvent(ev.id)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      toggleEvent(ev.id);
                                    }
                                  }}
                                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#731924]/40 ${
                                    isSelected
                                      ? "border-[#731924] bg-[#F3EAE0] shadow-sm"
                                      : "border-[#C5A059]/35 bg-[#FAF4EB] hover:border-[#731924]/50"
                                  }`}
                                >
                                  <div>
                                    <h4 className="font-[family-name:var(--font-cinzel)] text-xs font-bold tracking-wider text-[#731924] uppercase">
                                      {ev.name}
                                    </h4>
                                    <p className="mt-0.5 text-[10px] font-medium text-neutral-400">
                                      {ev.time}
                                    </p>
                                  </div>

                                  <div
                                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition-all ${
                                      isSelected
                                        ? "bg-[#731924] text-white"
                                        : "border border-[#C5A059]/60 text-transparent"
                                    }`}
                                  >
                                    ✓
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* E. Optional Wish / Message */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="rsvp-note"
                      className="block font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-wider text-[#731924] uppercase"
                    >
                      LEAVE A WISH OR NOTE (OPTIONAL)
                    </label>
                    <textarea
                      id="rsvp-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share a warm wish or special dietary requirement..."
                      className="w-full resize-none rounded-2xl border border-[#C5A059]/45 bg-[#FAF4EB] px-4 py-3 font-[family-name:var(--font-cormorant)] text-xs font-medium text-[#731924] transition-all outline-none placeholder:text-[#731924]/40 focus:border-[#731924] sm:text-sm"
                    />
                  </div>

                  {/* F. Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#731924] py-4 font-[family-name:var(--font-cinzel)] text-xs font-bold tracking-wider text-[#FDFBF7] uppercase shadow-md transition-all duration-150 hover:scale-[1.01] hover:bg-[#5C131C] active:scale-[0.99] sm:text-sm ${
                      submitting ? "cursor-not-allowed opacity-70" : ""
                    }`}
                  >
                    {submitting ? "SUBMITTING RSVP..." : "SUBMIT RSVP →"}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4 px-2 py-6 text-center"
                >
                  <div className="mx-auto animate-bounce text-4xl">🎉</div>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-800 shadow-inner">
                    ✓
                  </div>
                  <h3 className="font-[family-name:var(--font-cinzel)] text-xl font-bold tracking-wider text-[#731924] uppercase">
                    {attendance === "yes"
                      ? "You’re on the list!"
                      : "Response Recorded"}
                  </h3>
                  <p className="mx-auto max-w-xs font-[family-name:var(--font-cormorant)] text-xs leading-relaxed text-[#731924]/85 sm:text-sm">
                    {attendance === "yes"
                      ? `Thank you, ${guestName.trim()}! We are thrilled to celebrate with you${
                          guestCount > 1 ? ` (${guestCount} guests)` : ""
                        }.`
                      : `Thank you for letting us know, ${guestName.trim()}. You will be warmly remembered!`}
                  </p>
                  <button
                    type="button"
                    onClick={handleEditAgain}
                    className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#FAF6EF] px-4 py-1.5 font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-wider text-[#731924] uppercase transition hover:bg-[#F3EAE0]"
                  >
                    Update Response
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
