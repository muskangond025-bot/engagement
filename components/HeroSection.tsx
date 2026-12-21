"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RosePetals } from "./RosePetals";

interface HeroSectionProps {
  isRevealed: boolean;
  onScrollNext?: () => void;
}

/**
 * Exact 3-shape downward golden lotus/bud divider extracted from Southern Serenade.
 */
function LotusDivider({ width = 110 }: { width?: number }) {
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
 * Couple name with exact #731924 crimson base and Framer Motion 110deg champagne sheen sweep.
 */
function ShimmerCoupleName({
  name,
  delayed = false,
}: {
  name: string;
  delayed?: boolean;
}) {
  const scale = Math.min(1, 10 / Math.max(1, name.length));
  const fontSize = `calc(clamp(2.1rem, 7.6vw, 2.75rem) * ${scale})`;

  return (
    <span className="relative block leading-none">
      <span
        className="relative z-[1] block font-[family-name:var(--font-cinzel)] font-normal leading-none tracking-[0.08em] text-[#731924] uppercase"
        style={{ fontSize }}
      >
        {name}
      </span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] block font-[family-name:var(--font-cinzel)] font-normal leading-none tracking-[0.08em] uppercase"
        style={{
          fontSize,
          backgroundImage:
            "linear-gradient(110deg, transparent 30%, rgba(235, 220, 185, 0.7) 50%, transparent 70%)",
          backgroundSize: "200% 200%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
        animate={{ backgroundPosition: ["100% center", "-200% center"] }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "linear",
          delay: delayed ? 1.2 : 0,
        }}
      >
        {name}
      </motion.span>
    </span>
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

export function HeroSection({ isRevealed, onScrollNext }: HeroSectionProps) {
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 800], ["0%", "-4%"]);
  const parallaxY = useSpring(rawY, { stiffness: 55, damping: 18 });

  return (
    <section
      id="hero"
      aria-label="Wedding Hero - Southern Serenade"
      className="relative flex min-h-[100svh] w-full select-none flex-col items-center overflow-hidden bg-[#F8F3EA] text-center"
      style={{
        padding: "clamp(362px, 46svh, 430px) 16px 46px",
      }}
    >
      {/* Top-anchored watercolor artwork with smooth spring scroll parallax */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 origin-top overflow-hidden"
        style={{ y: parallaxY }}
      >
        <div className="relative mx-auto aspect-[3/4] w-full origin-top scale-[1.03]">
          <Image
            src="/images/hero-southern-serenade-v4.jpg"
            alt="South Indian Traditional Wedding Artwork"
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 480px"
            className="block object-cover object-top"
            style={{ transform: "translateY(-7.5%)" }}
          />
          {/* Subtle seamless bottom fade into #F8F3EA */}
          <div
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                "linear-gradient(to bottom, rgba(248,243,234,0) 0%, #F8F3EA 100%)",
            }}
          />
        </div>
      </motion.div>

      {/* 20 deterministic falling watercolor rose petals */}
      <RosePetals count={20} />

      {/* Centered lower-half wedding typography stack */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        animate={isRevealed ? "show" : "hidden"}
        className="relative z-20 flex w-full max-w-[360px] flex-col items-center"
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="mb-[2px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-[1.5] tracking-[0.30em] text-[#8B6834] uppercase"
        >
          THE WEDDING OF
        </motion.p>

        {/* 2. Top Divider */}
        <motion.div variants={itemVariants} className="mb-[2px]">
          <LotusDivider width={110} />
        </motion.div>

        {/* 3. Groom Name */}
        <motion.div
          variants={itemVariants}
          aria-label="Abhishek"
          className="box-border w-full px-[6px]"
        >
          <ShimmerCoupleName name="ABHISHEK" />
        </motion.div>

        {/* 4. Calligraphic Ampersand Row */}
        <motion.div
          variants={itemVariants}
          className="flex w-full items-center justify-center gap-[14px]"
        >
          <span
            className="h-[0.8px] w-[32px]"
            style={{
              background: "linear-gradient(to right, transparent, #C5A059)",
            }}
          />
          <span className="-translate-y-[2px] font-[family-name:var(--font-cormorant)] text-[1.8rem] italic font-normal leading-[0.8] text-[#8B6834]">
            &amp;
          </span>
          <span
            className="h-[0.8px] w-[32px]"
            style={{
              background: "linear-gradient(to left, transparent, #C5A059)",
            }}
          />
        </motion.div>

        {/* 5. Bride Name */}
        <motion.div
          variants={itemVariants}
          aria-label="Anaya"
          className="box-border w-full px-[6px]"
        >
          <ShimmerCoupleName name="ANAYA" delayed />
        </motion.div>

        {/* 6. Subtitle */}
        <motion.p
          variants={itemVariants}
          className="mb-[2px] mt-[3px] font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold leading-[1.5] tracking-[0.30em] text-[#8B6834] uppercase"
        >
          ARE GETTING MARRIED
        </motion.p>

        {/* 7. Bottom Divider */}
        <motion.div variants={itemVariants} className="mb-[2px]">
          <LotusDivider width={100} />
        </motion.div>

        {/* 8. Date & Time Block */}
        <motion.div
          variants={itemVariants}
          className="mb-[2px] mt-[1px] flex w-full max-w-[320px] flex-col items-center justify-center"
        >
          <span className="mb-[2px] font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold leading-[1.5] tracking-[0.32em] text-[#8B6834] uppercase">
            NOVEMBER
          </span>

          {/* Royal gilded medallion date lockup (THU · 26 · 2026) */}
          <div className="my-[3px] flex w-full max-w-[310px] items-center justify-center gap-[10px]">
            {/* Left double-hairline filigree wing: THU */}
            <div className="flex flex-1 flex-col items-end">
              <div className="flex w-full items-center justify-end gap-[4px]">
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="text-[5px] leading-none text-[#C5A059]"
                >
                  ◆
                </span>
              </div>
              <span className="py-[5px] pr-[3px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-none tracking-[0.26em] text-[#731924] uppercase">
                THU
              </span>
              <div className="flex w-full items-center justify-end gap-[4px]">
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="text-[5px] leading-none text-[#C5A059]"
                >
                  ◆
                </span>
              </div>
            </div>

            {/* Center jewel: antique-gold scalloped crest medallion cradling 26 */}
            <div className="relative flex h-[62px] w-[62px] shrink-0 items-center justify-center">
              {/* Soft warm halo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[4px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(226,198,132,0.34) 0%, rgba(226,198,132,0) 70%)",
                }}
              />

              {/* Rotating dashed outer gold filigree ring */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="pointer-events-none absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="40"
                  cy="40"
                  r="37"
                  fill="none"
                  stroke="#C5A059"
                  strokeWidth="0.9"
                  strokeDasharray="2 3.2"
                  strokeOpacity="0.72"
                />
                <circle cx="40" cy="3" r="1.7" fill="#C5A059" />
                <circle cx="77" cy="40" r="1.7" fill="#C5A059" />
                <circle cx="40" cy="77" r="1.7" fill="#C5A059" />
                <circle cx="3" cy="40" r="1.7" fill="#C5A059" />
              </motion.svg>

              {/* Inner gilded diamond-cut bezel */}
              <span
                aria-hidden="true"
                className="absolute inset-[5px] rounded-full border border-[#C5A059]/85 shadow-[inset_0_0_12px_rgba(197,160,89,0.22),0_4px_14px_rgba(115,25,36,0.12)]"
                style={{
                  background:
                    "radial-gradient(circle at 38% 28%, #FFFDF8 0%, #F9F0DE 62%, #EFE0C2 100%)",
                }}
              />

              {/* Delicate inner ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[8.5px] rounded-full border border-[#C5A059]/35"
              />

              {/* Subtle sweeping champagne sheen across the medallion */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px] overflow-hidden rounded-full"
              >
                <motion.span
                  className="block h-full w-full"
                  style={{
                    background:
                      "linear-gradient(120deg, transparent 30%, rgba(255,248,224,0.72) 50%, transparent 70%)",
                    backgroundSize: "240% 240%",
                  }}
                  animate={{
                    backgroundPosition: ["130% center", "-130% center"],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 5.8,
                    ease: "linear",
                    delay: 0.8,
                  }}
                />
              </motion.span>

              {/* Embossed crimson numeral 26 */}
              <span className="relative z-10 -translate-y-[1px] font-[family-name:var(--font-display)] text-[1.95rem] font-bold leading-none tracking-[0.02em] text-[#731924] drop-shadow-[0_1px_0_rgba(255,252,244,0.9)]">
                26
              </span>
            </div>

            {/* Right double-hairline filigree wing: 2026 */}
            <div className="flex flex-1 flex-col items-start">
              <div className="flex w-full items-center justify-start gap-[4px]">
                <span
                  aria-hidden="true"
                  className="text-[5px] leading-none text-[#C5A059]"
                >
                  ◆
                </span>
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to left, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
              </div>
              <span className="py-[5px] pl-[3px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-none tracking-[0.24em] text-[#731924] uppercase">
                2026
              </span>
              <div className="flex w-full items-center justify-start gap-[4px]">
                <span
                  aria-hidden="true"
                  className="text-[5px] leading-none text-[#C5A059]"
                >
                  ◆
                </span>
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to left, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          <span className="mt-[2px] font-[family-name:var(--font-cormorant)] text-[13px] font-semibold leading-[1.5] tracking-[0.16em] text-[#8B6834] uppercase">
            11:00 AM ONWARDS
          </span>
        </motion.div>

        {/* 9. Location Pin & Venue Lockup */}
        <motion.div
          variants={itemVariants}
          className="mt-[2px] flex max-w-[92%] flex-col items-center text-center"
        >
          <div className="mb-[2px]">
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="#8B6834"
              aria-hidden="true"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <p className="mb-[1px] font-[family-name:var(--font-cinzel)] text-[1.1rem] font-semibold leading-[1.15] tracking-[0.06em] text-[#731924] uppercase">
            SRI NARAYANA VANAM
          </p>
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] font-bold leading-[1.15] tracking-[0.18em] text-[#8B6834] uppercase">
            HYDERABAD, TELANGANA
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll prompt anchored cleanly below venue with zero overlap */}
      <motion.button
        type="button"
        onClick={onScrollNext}
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 2.8, duration: 1.2 }}
        className="absolute bottom-[clamp(8px,1.8vh,16px)] left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-[2px] outline-none focus-visible:ring-2 focus-visible:ring-[#731924]"
      >
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-[2px]"
        >
          <span className="font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.24em] text-[#8B6834] opacity-75 uppercase">
            SCROLL
          </span>
          <svg
            viewBox="0 0 16 10"
            width="12"
            height="7"
            fill="none"
            stroke="#8B6834"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ opacity: 0.75 }}
            aria-hidden="true"
          >
            <path d="M1 1.5 L8 8 L15 1.5" />
          </svg>
        </motion.span>
      </motion.button>
    </section>
  );
}
