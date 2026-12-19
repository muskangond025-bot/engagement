"use client";

import React from "react";
import Image from "next/image";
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
  hidden: { opacity: 0, y: 14 },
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
      className="pointer-events-none absolute bottom-[12px] z-[2] opacity-40"
      style={{
        left: flip ? undefined : 10,
        right: flip ? 10 : undefined,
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
 * Phase 8B: Full-width hanging pink blossom & glowing lantern footer.
 * - Garland stretches edge-to-edge (left to right) with natural breeze sway & lantern glow.
 * - Keeps the exact compact footer height with crisp, unobstructed text readability
 *   over a warm luxury sunlit ivory-blush gradient backdrop.
 */
export function WeddingFooter() {
  return (
    <footer
      aria-label="Invitation Footer"
      className="relative flex min-h-[390px] w-full flex-col justify-end overflow-hidden border-t border-[#C5A059]/35 px-[20px] pb-[calc(14px+env(safe-area-inset-bottom,0px))] pt-[148px] text-center sm:min-h-[450px] sm:pb-[22px] sm:pt-[175px]"
      style={{
        backgroundColor: "#FCF6EE",
        backgroundImage: `
          url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 30 Q15 15, 30 30 T59 30' stroke='rgba(43, 59, 37, 0.045)' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Cpath d='M30 1 Q45 15, 30 30 T30 59' stroke='rgba(43, 59, 37, 0.025)' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='15' cy='15' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='45' cy='15' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='15' cy='45' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='45' cy='45' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='30' cy='30' r='2' fill='rgba(197, 160, 89, 0.10)'/%3E%3C/svg%3E"),
          linear-gradient(180deg, #FDF6EE 0%, #FAF0E4 55%, #F4E4D4 100%)
        `,
        backgroundSize: "60px 60px, 100% 100%",
      }}
    >
      {/* Subtle sunlit warm blush ambient bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 18%, rgba(255, 224, 214, 0.45) 0%, transparent 72%)",
        }}
      />

      {/* Full unclipped edge-to-edge hanging floral & glowing lantern garland (native 1:1 ratio) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 0.94, y: 0 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-[-6%] top-[-10px] z-[1] w-[112%] select-none sm:top-[-14px]"
      >
        <motion.div
          animate={{
            rotate: [-1.2, 1.2, -1.2],
            x: [-2.5, 2.5, -2.5],
          }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top center" }}
          className="relative aspect-square w-full"
        >
          <Image
            src="/images/footer-lantern-garland.jpg"
            alt="Full-width watercolor hanging pink flowers and glowing lanterns"
            fill
            unoptimized
            sizes="(max-width: 1024px) 115vw, 540px"
            className="object-contain object-top mix-blend-multiply"
            style={{ filter: "contrast(1.06) saturate(1.12)" }}
          />

          {/* Flickering warm candlelight inside left lantern */}
          <motion.span
            animate={{
              opacity: [0.38, 0.92, 0.46, 0.84, 0.38],
              scale: [0.9, 1.22, 0.96, 1.15, 0.9],
            }}
            transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[48.6%] top-[59%] h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,222,140,0.78) 0%, rgba(244,170,118,0.28) 52%, transparent 74%)",
            }}
          />

          {/* Flickering warm candlelight inside right lantern */}
          <motion.span
            animate={{
              opacity: [0.42, 0.95, 0.4, 0.88, 0.42],
              scale: [0.94, 1.25, 0.95, 1.16, 0.94],
            }}
            transition={{
              duration: 3.7,
              delay: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[59.6%] top-[74.5%] h-[50px] w-[50px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,226,152,0.82) 0%, rgba(244,162,190,0.28) 52%, transparent 74%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Delicate floating gold stardust sparkles near blossoms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        {[
          { left: "12%", top: "24%", delay: 0.2, duration: 2.8 },
          { left: "86%", top: "28%", delay: 0.9, duration: 3.2 },
          { left: "26%", top: "56%", delay: 1.4, duration: 2.9 },
          { left: "78%", top: "62%", delay: 0.5, duration: 3.4 },
        ].map((sp, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: sp.left,
              top: sp.top,
              fontSize: 9,
              color: "#D9AE57",
              textShadow: "0 0 8px rgba(235, 196, 114, 0.95)",
              lineHeight: 1,
            }}
            animate={{
              opacity: [0.15, 0.95, 0.15],
              scale: [0.65, 1.25, 0.65],
            }}
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* Corner botanical sprig ornaments */}
      <BotanicalSprig />
      <BotanicalSprig flip />

      {/* Airy translucent glass veil — keeps full lantern/garland visible behind crisp text */}
      <motion.div
        variants={footerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 mx-auto flex max-w-[320px] flex-col items-center rounded-[24px] px-5 py-3.5"
        style={{
          background:
            "radial-gradient(ellipse 92% 88% at 50% 50%, rgba(253, 249, 243, 0.36) 0%, rgba(253, 249, 243, 0.18) 58%, rgba(253, 249, 243, 0) 100%)",
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
        }}
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={footerItem}
          className="mb-[5px] font-[family-name:var(--font-montserrat)] font-semibold tracking-[0.22em] text-[#2B3B25]/90 uppercase"
          style={{
            fontSize: "clamp(9px, 2.5vw, 10.5px)",
            textShadow:
              "0 1px 10px rgba(253, 249, 243, 0.92), 0 0 4px rgba(253, 249, 243, 0.85)",
          }}
        >
          CRAFTED BY
        </motion.p>

        {/* 2. Demo Brand Lockup */}
        <motion.a
          variants={footerItem}
          href="#hero"
          className="mb-[10px] flex flex-row items-center justify-center gap-[10px] no-underline"
        >
          <div
            aria-hidden="true"
            className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full shadow-[0_6px_14px_rgba(115,25,36,0.22)]"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #8A2230 0%, #731924 72%, #501018 100%)",
            }}
          >
            <svg
              viewBox="0 0 36 36"
              width="32"
              height="32"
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
            style={{
              fontSize: "clamp(34px, 9.5vw, 39px)",
              textShadow:
                "0 1px 12px rgba(253, 249, 243, 0.95), 0 0 6px rgba(253, 249, 243, 0.85)",
            }}
          >
            Velvet Vows
          </span>
        </motion.a>

        {/* 3. Two-Line Tagline */}
        <motion.p
          variants={footerItem}
          className="mb-[12px] max-w-[260px] font-[family-name:var(--font-montserrat)] font-medium leading-[1.58] text-[#2B3B25]/90"
          style={{
            fontSize: "clamp(9.5px, 2.7vw, 11.5px)",
            textShadow:
              "0 1px 10px rgba(253, 249, 243, 0.92), 0 0 4px rgba(253, 249, 243, 0.85)",
          }}
        >
          Create Beautiful Digital Invitations.
          <br />
          Share Love. Share Moments.
        </motion.p>

        {/* 4. Demo Social Icon Buttons */}
        <motion.div
          variants={footerItem}
          className="mb-[12px] flex items-center justify-center gap-[14px]"
        >
          <a
            href="https://instagram.com/velvetvows.example"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (demo)"
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-[1.5px] border-[#C5A059]/45 bg-[#FDFBF7]/40 text-[#2B3B25]/90 backdrop-blur-[2px] transition-[border-color,background] duration-200 hover:border-[#731924]/55 hover:bg-[#FCF5F1]/70"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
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
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-[1.5px] border-[#C5A059]/45 bg-[#FDFBF7]/40 text-[#2B3B25]/90 backdrop-blur-[2px] transition-[border-color,background] duration-200 hover:border-[#731924]/55 hover:bg-[#FCF5F1]/70"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z" />
            </svg>
          </a>
        </motion.div>

        {/* 5. Demo Website Link */}
        <motion.a
          variants={footerItem}
          href="#hero"
          className="font-[family-name:var(--font-montserrat)] font-semibold tracking-[0.06em] text-[#2B3B25]/90 no-underline transition-colors hover:text-[#731924]"
          style={{
            fontSize: "clamp(9.5px, 2.7vw, 11.5px)",
            textShadow:
              "0 1px 10px rgba(253, 249, 243, 0.92), 0 0 4px rgba(253, 249, 243, 0.85)",
          }}
        >
          www.velvetvows.example
        </motion.a>
      </motion.div>
    </footer>
  );
}
