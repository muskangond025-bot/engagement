"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Shared 3-shape downward golden lotus divider extracted from Southern Serenade (Component E).
 */
function LotusDivider({ width = 135 }: { width?: number }) {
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

interface CelebrationVenueSectionProps {
  mapUrl?: string;
}

/**
 * Phase 5: "CELEBRATION VENUE" / "SRI NARAYANA VANAM" (#venue)
 * Matches the live Southern Serenade layout, colors, typography, QR card,
 * GET DIRECTIONS button, and Framer Motion stagger reveal with the
 * user-supplied mandapam doorway image blended smoothly along its top edge.
 */
export function CelebrationVenueSection({
  mapUrl = "https://www.google.com/maps/search/?api=1&query=Financial+District+Gachibowli+Hyderabad+Telangana",
}: CelebrationVenueSectionProps) {
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
    mapUrl
  )}&size=220x220&color=731924&bgcolor=FAF6EF&qzone=2&format=png`;

  return (
    <section
      id="venue"
      aria-label="Wedding Venue - Southern Serenade"
      className="relative box-border flex w-full flex-col items-center justify-between overflow-hidden bg-[#F8F3EA]"
      style={{
        paddingTop: "clamp(58px, 10svh, 76px)",
        paddingBottom: 0,
        paddingLeft: 20,
        paddingRight: 20,
      }}
    >
      {/* Subtle warm ivory parchment wash behind upper content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 65% at 50% 24%, rgba(252,248,240,0.96) 0%, rgba(246,236,216,0.92) 70%, rgba(235,219,190,0.8) 100%)",
        }}
      />

      {/* Centered content stack with exact live Framer Motion stagger reveal */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 w-full max-w-[370px] text-center"
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="mb-[5px] font-[family-name:var(--font-cinzel)] text-[11.5px] font-bold leading-[1.5] tracking-[0.28em] text-[#8B6834] uppercase"
        >
          CELEBRATION VENUE
        </motion.p>

        {/* 2. Venue Heading */}
        <motion.h2
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[1.85rem] font-normal leading-[1.15] tracking-[0.04em] text-[#731924] uppercase"
        >
          SRI NARAYANA VANAM
        </motion.h2>

        {/* 3. Golden Lotus Divider (width=135) */}
        <motion.div variants={itemVariants} className="mb-[12px]">
          <LotusDivider width={135} />
        </motion.div>

        {/* 4. Address Lines */}
        <motion.div variants={itemVariants} className="mb-[16px]">
          <p className="mb-[4px] font-[family-name:var(--font-cormorant)] text-[16px] font-semibold leading-[1.4] text-[#352520]">
            Sri Narayana Vanam Mahal, Financial District
          </p>
          <p className="font-[family-name:var(--font-cormorant)] text-[15px] font-semibold leading-[1.4] text-[#8B6834]">
            Gachibowli, Hyderabad, Telangana
          </p>
        </motion.div>

        {/* 5. Crimson QR Code Card */}
        <motion.div
          variants={itemVariants}
          className="mb-[16px] mt-[10px] flex flex-col items-center"
        >
          <div
            className="rounded-[14px] bg-[#FAF6EF] p-[7px]"
            style={{
              border: "1.2px solid rgba(197, 160, 89, 0.45)",
              boxShadow: "0 4px 14px rgba(115, 25, 36, 0.08)",
            }}
          >
            <Image
              src={qrSrc}
              alt="Scan for Directions"
              width={105}
              height={105}
              unoptimized
              className="block rounded-[8px]"
            />
          </div>
          <span className="mt-[6px] font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold leading-[1.5] tracking-[0.18em] text-[#8B6834] uppercase">
            SCAN FOR LOCATION
          </span>
        </motion.div>

        {/* 6. GET DIRECTIONS Pill Button */}
        <motion.a
          variants={itemVariants}
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center justify-center gap-[8px] rounded-[30px] bg-[#731924] px-[28px] py-[12px] font-[family-name:var(--font-cinzel)] text-[12px] font-bold leading-[18px] tracking-[0.18em] text-[#FDFBF7] no-underline uppercase transition-transform duration-200"
          style={{
            boxShadow: "0 6px 18px rgba(115, 25, 36, 0.28)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="#FDFBF7"
            aria-hidden="true"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          GET DIRECTIONS
        </motion.a>
      </motion.div>

      {/* Full-bleed crisp venue mandapam photo with zero haze/blur overlay */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-0 -mx-[20px] mt-7 aspect-[3/2] w-[calc(100%+40px)] overflow-hidden border-t border-[#C5A059]/35"
      >
        <Image
          src="/images/venue-mandapam.jpg"
          alt="Traditional South Indian wedding venue entrance adorned with marigold garlands, brass lamps, and floral rangoli"
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 480px"
          className="block select-none object-cover object-center"
        />
      </motion.div>
    </section>
  );
}
