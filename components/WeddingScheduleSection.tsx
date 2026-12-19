"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ScheduleEvent {
  time: string;
  title: string;
  date: string;
  description: string;
}

const EVENTS: ScheduleEvent[] = [
  {
    time: "10:00 AM",
    title: "HALDI CEREMONY",
    date: "25 NOVEMBER 2026",
    description:
      "Auspicious turmeric ceremony filled with love and familial warmth.",
  },
  {
    time: "11:00 AM",
    title: "WEDDING CEREMONY",
    date: "26 NOVEMBER 2026",
    description:
      "The sacred hour of Mangalya Dharana and the Seven Sacred Steps.",
  },
  {
    time: "07:00 PM",
    title: "GRAND RECEPTION",
    date: "26 NOVEMBER 2026",
    description:
      "An evening of celebration with loved ones, dinner, and blessings.",
  },
];

/**
 * Shared 3-shape downward golden lotus divider extracted from Southern Serenade (Component E).
 */
function LotusDivider({ width = 140 }: { width?: number }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-[6px] flex items-center justify-center gap-[8px]"
      style={{ width }}
    >
      <span className="h-[0.8px] flex-1 bg-[#C5A059] opacity-65" />
      <svg
        viewBox="0 0 32 16"
        width="26"
        height="13"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M16 15 C16 15 9 8 7 3 C10 5 13 6 16 6 C19 6 22 5 25 3 C23 8 16 15 16 15Z"
          fill="#C5A059"
          opacity="0.9"
        />
        <path
          d="M16 15 C16 15 12 10 11 5 C13 7 15 8 16 8 C17 8 19 7 21 5 C20 10 16 15 16 15Z"
          fill="#C5A059"
          opacity="0.65"
        />
        <circle cx="16" cy="4.5" r="1.3" fill="#C5A059" />
      </svg>
      <span className="h-[0.8px] flex-1 bg-[#C5A059] opacity-65" />
    </div>
  );
}

const headerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.35,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

/**
 * Phase 6: "TIMELINE OF EVENTS" / "Wedding Schedule" (#schedule)
 * Matches the exact live S-curve Bezier path, crimson/gold gradient, lotus badges,
 * continuous floating/swaying animation, alternating rows, colors, and typography.
 */
export function WeddingScheduleSection() {
  const rowHeight = 155;
  const totalHeight = Math.max(390, EVENTS.length * rowHeight);
  const dotPoints = EVENTS.map((_, i) => ({
    x: 200,
    y: 25 + i * rowHeight + rowHeight / 2,
  }));

  const curvePath = dotPoints.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = dotPoints[i - 1];
    const dy = p.y - prev.y;
    const dx = (i - 1) % 2 === 0 ? 45 : -45;
    return `${acc} C ${200 + dx} ${(prev.y + dy / 3).toFixed(4)}, ${
      200 + dx
    } ${(p.y - dy / 3).toFixed(4)}, ${p.x} ${p.y}`;
  }, "");

  return (
    <section
      id="schedule"
      aria-label="Wedding Schedule - Southern Serenade"
      className="relative box-border flex min-h-[100svh] w-full flex-col items-center overflow-hidden bg-[#F8F3EA] px-[16px] py-[70px]"
    >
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

      {/* Section header */}
      <motion.div
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 mb-[30px] text-center"
      >
        <motion.p
          variants={itemVariants}
          className="mb-[5px] font-[family-name:var(--font-cinzel)] text-[11.5px] font-bold leading-[1.5] tracking-[0.28em] text-[#8B6834] uppercase"
        >
          TIMELINE OF EVENTS
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[2.05rem] font-normal leading-[1.5] tracking-[0.04em] text-[#731924] uppercase"
        >
          Wedding Schedule
        </motion.h2>

        <motion.div variants={itemVariants}>
          <LotusDivider width={140} />
        </motion.div>
      </motion.div>

      {/* S-Curve Timeline Container */}
      <div
        className="relative z-10 mx-auto w-full max-w-[430px]"
        style={{ minHeight: totalHeight }}
      >
        {/* Center curved gold-to-crimson SVG path */}
        <svg
          viewBox={`0 0 400 ${totalHeight}`}
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="southernGoldCurve"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B6834" stopOpacity="0.3" />
              <stop offset="25%" stopColor="#731924" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#C5A059" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#731924" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8B6834" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path
            d={curvePath}
            stroke="url(#southernGoldCurve)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {dotPoints.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill="#731924"
              opacity="0.9"
            />
          ))}
        </svg>

        {/* Alternating left/right event rows */}
        <div className="relative z-10 flex w-full flex-col">
          {EVENTS.map((ev, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 1.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="relative box-border flex min-h-[155px] w-full items-center"
                style={{
                  justifyContent: isLeft ? "flex-start" : "flex-end",
                  paddingLeft: isLeft ? 6 : 0,
                  paddingRight: isLeft ? 0 : 6,
                }}
              >
                <div className="flex w-[152px] select-none flex-col items-center text-center">
                  {/* Continuously floating & swaying circular lotus badge */}
                  <motion.div
                    animate={{
                      y: [0, -4, 0],
                      rotate: isLeft ? [-2, 2, -2] : [2, -2, 2],
                    }}
                    transition={{
                      duration: 3.2 + (index % 3) * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className="mb-[7px] flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#FAF6EF]"
                    style={{
                      border: "1.2px solid rgba(197, 160, 89, 0.45)",
                      boxShadow: "0 4px 12px rgba(115, 25, 36, 0.12)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 21 C12 21 6 15 4 10 C7 12 9.5 13 12 13 C14.5 13 17 12 20 10 C18 15 12 21 12 21Z"
                        fill="#731924"
                        opacity="0.85"
                      />
                      <circle cx="12" cy="7" r="2.2" fill="#8B6834" />
                    </svg>
                  </motion.div>

                  {/* Time */}
                  <div className="mb-[4px] font-[family-name:var(--font-cinzel)] text-[15.5px] font-bold leading-none tracking-[0.06em] text-[#731924]">
                    {ev.time}
                  </div>

                  {/* Title */}
                  <h4 className="mb-[3px] font-[family-name:var(--font-cinzel)] text-[13.5px] font-semibold leading-[1.25] tracking-[0.12em] text-[#8B6834] uppercase">
                    {ev.title}
                  </h4>

                  {/* Date */}
                  <span className="font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-[1.5] tracking-[0.14em] text-[#731924] opacity-88 uppercase">
                    {ev.date}
                  </span>

                  {/* Description */}
                  <p className="mt-[6px] font-[family-name:var(--font-cormorant)] text-[13px] italic font-normal leading-[1.35] text-[#352520] opacity-90">
                    {ev.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
