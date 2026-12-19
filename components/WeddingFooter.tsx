"use client";

import React from "react";
import { motion } from "framer-motion";

const footerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const footerItem = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function BotanicalSprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 90 50"
      width="78"
      height="44"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[16px] opacity-35"
      style={{
        left: flip ? undefined : 12,
        right: flip ? 12 : undefined,
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <path
        d="M10 42 Q35 28 80 10"
        stroke="#2B3B25"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M22 36 Q18 22 32 20 Q28 34 22 36Z"
        fill="#2B3B25"
        opacity="0.6"
      />
      <path
        d="M38 28 Q36 14 50 13 Q46 27 38 28Z"
        fill="#2B3B25"
        opacity="0.5"
      />
      <path
        d="M54 20 Q54 6 68 6 Q63 19 54 20Z"
        fill="#2B3B25"
        opacity="0.4"
      />
      <circle cx="18" cy="38" r="2.2" fill="#2B3B25" opacity="0.35" />
      <circle cx="70" cy="9" r="2" fill="#2B3B25" opacity="0.3" />
    </svg>
  );
}

/**
 * Phase 8B: Traditional-themed footer with exact visual layout, typography,
 * icons, tile background, and corner sprigs — populated with safe fake/demo data.
 */
export function WeddingFooter() {
  return (
    <footer
      aria-label="Invitation Footer"
      className="relative w-full overflow-hidden bg-[#FDFBF7] px-[24px] pb-[28px] pt-[36px] text-center"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 30 Q15 15, 30 30 T59 30' stroke='rgba(43, 59, 37, 0.04)' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Cpath d='M30 1 Q45 15, 30 30 T30 59' stroke='rgba(43, 59, 37, 0.02)' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='15' cy='15' r='1.5' fill='rgba(216, 178, 110, 0.08)'/%3E%3Ccircle cx='45' cy='15' r='1.5' fill='rgba(216, 178, 110, 0.08)'/%3E%3Ccircle cx='15' cy='45' r='1.5' fill='rgba(216, 178, 110, 0.08)'/%3E%3Ccircle cx='45' cy='45' r='1.5' fill='rgba(216, 178, 110, 0.08)'/%3E%3Ccircle cx='30' cy='30' r='2' fill='rgba(216, 178, 110, 0.06)'/%3E%3C/svg%3E")`,
        backgroundSize: "60px 60px",
      }}
    >
      {/* Subtle radial warm gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(216, 178, 110, 0.04) 0%, transparent 70%)",
        }}
      />

      {/* Corner botanical sprig ornaments */}
      <BotanicalSprig />
      <BotanicalSprig flip />

      <motion.div
        variants={footerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={footerItem}
          className="mb-[6px] font-[family-name:var(--font-montserrat)] font-medium tracking-[0.22em] text-[#2B3B25]/65 uppercase"
          style={{ fontSize: "clamp(9px, 2.6vw, 11px)" }}
        >
          CRAFTED BY
        </motion.p>

        {/* 2. Demo Brand Lockup */}
        <motion.a
          variants={footerItem}
          href="#hero"
          className="mb-[12px] flex flex-row items-center justify-center gap-[10px] no-underline"
        >
          <div
            aria-hidden="true"
            className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #8A2230 0%, #731924 72%, #501018 100%)",
            }}
          >
            {/* Crisp heart-in-envelope line mark */}
            <svg
              viewBox="0 0 36 36"
              width="34"
              height="34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 19 C13 15 10.5 11.5 12.8 8.8 C14.5 6.8 17 8 18 9.8 C19 8 21.5 6.8 23.2 8.8 C25.5 11.5 23 15 18 19 Z"
                stroke="#FDFBF7"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="8.5"
                y="19"
                width="19"
                height="11.5"
                rx="1.6"
                stroke="#FDFBF7"
                strokeWidth="1.4"
              />
              <path
                d="M9 19.8 L18 25.5 L27 19.8"
                stroke="#FDFBF7"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <span
            className="font-[family-name:var(--font-script)] font-normal leading-none tracking-[0.02em] text-[#1E2B18]"
            style={{ fontSize: "clamp(35px, 10vw, 40px)" }}
          >
            Velvet Vows
          </span>
        </motion.a>

        {/* 3. Two-Line Tagline */}
        <motion.p
          variants={footerItem}
          className="mb-[14px] max-w-[260px] font-[family-name:var(--font-montserrat)] font-normal leading-[1.6] text-[#2B3B25]/65"
          style={{ fontSize: "clamp(9.5px, 2.8vw, 12px)" }}
        >
          Create Beautiful Digital Invitations.
          <br />
          Share Love. Share Moments.
        </motion.p>

        {/* 4. Demo Social Icon Buttons (Instagram & WhatsApp) */}
        <motion.div
          variants={footerItem}
          className="mb-[16px] flex items-center justify-center gap-[14px]"
        >
          <a
            href="https://instagram.com/velvetvows.example"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (demo)"
            className="flex h-[40px] w-[40px] items-center justify-center rounded-full border-[1.5px] border-[#C5A880]/25 text-[#2B3B25]/65 transition-[border-color,background] duration-200 hover:border-[#C5A880]/50 hover:bg-[#C5A880]/5"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          <a
            href="https://wa.me/919000000000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp (demo)"
            className="flex h-[40px] w-[40px] items-center justify-center rounded-full border-[1.5px] border-[#C5A880]/25 text-[#2B3B25]/65 transition-[border-color,background] duration-200 hover:border-[#C5A880]/50 hover:bg-[#C5A880]/5"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z" />
            </svg>
          </a>
        </motion.div>

        {/* 5. Fake Demo Website Link */}
        <motion.a
          variants={footerItem}
          href="#hero"
          className="font-[family-name:var(--font-montserrat)] font-medium tracking-[0.06em] text-[#2B3B25]/65 no-underline transition-colors hover:text-[#2B3B25]"
          style={{ fontSize: "clamp(9.5px, 2.8vw, 12px)" }}
        >
          www.velvetvows.example
        </motion.a>
      </motion.div>
    </footer>
  );
}
