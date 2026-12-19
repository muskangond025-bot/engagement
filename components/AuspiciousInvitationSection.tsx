"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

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

/**
 * Exact bottom golden diamond divider extracted from Southern Serenade (Component D).
 */
function DiamondDivider({ width = 180 }: { width?: number }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-[6px] flex items-center justify-center gap-[6px]"
      style={{ width }}
    >
      <span className="h-[0.75px] flex-1 bg-[#C5A059] opacity-55" />
      <span className="text-[8px] leading-none text-[#C5A059] opacity-85">
        ◆
      </span>
      <span className="h-[0.75px] flex-1 bg-[#C5A059] opacity-55" />
    </div>
  );
}

const stackVariants = {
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
 * Phase 4: "AUSPICIOUS INVITATION" / "Dear Friends & Family" (#welcome)
 * Matches the live Southern Serenade layout, colors, typography, dividers,
 * and Framer Motion stagger reveal with the user's transparent kalash PNG.
 */
export function AuspiciousInvitationSection() {
  return (
    <section
      id="welcome"
      aria-label="Welcome and Invitation"
      className="relative box-border flex min-h-[700px] w-full flex-col items-center justify-between overflow-hidden bg-[#F8F3EA]"
      style={{
        paddingTop: "clamp(58px, 11svh, 82px)",
        paddingBottom: 28,
        paddingLeft: 22,
        paddingRight: 22,
      }}
    >
      {/* Subtle warm ivory parchment wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 70% at 50% 24%, rgba(252,248,240,0.96) 0%, rgba(245,235,216,0.9) 65%, rgba(235,219,190,0.75) 100%)",
        }}
      />

      {/* Centered typography stack with exact live Framer Motion stagger reveal */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 w-full max-w-[380px] text-center"
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[11.5px] font-bold leading-[1.5] tracking-[0.28em] text-[#8B6834] uppercase"
        >
          AUSPICIOUS INVITATION
        </motion.p>

        {/* 2. Heading */}
        <motion.h2
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[2.05rem] font-normal leading-[1.15] tracking-[0.04em] text-[#731924] uppercase"
        >
          Dear Friends &amp; Family
        </motion.h2>

        {/* 3. Top Golden Lotus Divider (width=140) */}
        <motion.div variants={itemVariants}>
          <LotusDivider width={140} />
        </motion.div>

        {/* 4. Body Paragraph */}
        <motion.p
          variants={itemVariants}
          className="mx-auto my-[16px] max-w-[96%] whitespace-pre-line text-center font-[family-name:var(--font-cormorant)] text-[15.5px] font-medium leading-[1.65] text-[#352520]"
        >
          With the divine blessings of the Almighty and our ancestors, we
          cordially invite you and your family to celebrate the auspicious union
          of our children. Your presence and heartfelt blessings will make this
          sacred occasion truly memorable.
        </motion.p>

        {/* 5. Bottom Golden Diamond Divider (width=180) */}
        <motion.div variants={itemVariants}>
          <DiamondDivider width={180} />
        </motion.div>

        {/* 6. Footer Line */}
        <motion.p
          variants={itemVariants}
          className="mt-[12px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-[1.5] tracking-[0.20em] text-[#8B6834] uppercase"
        >
          JOIN US IN CELEBRATION &amp; BLESSINGS
        </motion.p>
      </motion.div>

      {/* User-supplied transparent ceremonial brass kalash PNG */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-6 flex w-full max-w-[300px] items-center justify-center"
      >
        <Image
          src="/images/welcome-kalash.png"
          alt="Traditional South Indian brass kalash with flowers, coconut, bananas, and gold-bordered cloth"
          width={360}
          height={360}
          unoptimized
          className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(115,25,36,0.14)]"
        />
      </motion.div>
    </section>
  );
}
