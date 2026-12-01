"use client";

import React from "react";
import { motion } from "framer-motion";
import { AgeGroup, LessonItem } from "@/types/dashboard";

export function MascotIllustration({ ageGroup }: { ageGroup: AgeGroup }) {
  if (ageGroup === "adult") {
    // Mature, dignified geometric emblem for Adults (18+)
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full drop-shadow-md">
          <defs>
            <linearGradient id="adultShield" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <circle cx="70" cy="70" r="60" fill="rgba(255,255,255,0.08)" />
          <path
            d="M70 20 L110 36 V68 C110 95 92 114 70 122 C48 114 30 95 30 68 V36 Z"
            fill="url(#adultShield)"
            opacity="0.92"
          />
          <path
            d="M70 34 L98 45 V68 C98 88 85 103 70 109 C55 103 42 88 42 68 V45 Z"
            fill="rgba(15,23,42,0.28)"
          />
          <circle cx="70" cy="60" r="10" fill="#FBBF24" />
          <path
            d="M52 88 C55 76 85 76 88 88"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>
    );
  }

  if (ageGroup === "child") {
    // Friendly, warm star-owl mascot "Lumi" for Children (5-10)
    return (
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full drop-shadow-lg">
          <circle cx="70" cy="70" r="58" fill="rgba(255,255,255,0.16)" />
          {/* Ears / Star Tips */}
          <polygon points="42,38 54,22 60,42" fill="#FBBF24" />
          <polygon points="98,38 86,22 80,42" fill="#FBBF24" />
          {/* Body */}
          <ellipse cx="70" cy="78" rx="38" ry="40" fill="#FEF3C7" />
          <ellipse cx="70" cy="86" rx="26" ry="26" fill="#FFFFFF" />
          {/* Eyes */}
          <circle cx="55" cy="66" r="11" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3" />
          <circle cx="85" cy="66" r="11" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3" />
          <circle cx="56" cy="66" r="5" fill="#1E1B4B" />
          <circle cx="86" cy="66" r="5" fill="#1E1B4B" />
          <circle cx="58" cy="64" r="1.8" fill="#FFFFFF" />
          <circle cx="88" cy="64" r="1.8" fill="#FFFFFF" />
          {/* Beak & Smile */}
          <polygon points="65,74 75,74 70,82" fill="#F59E0B" />
          {/* Scarf */}
          <path d="M44 92 Q70 102 96 92" stroke="#14B8A6" strokeWidth="7" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>
    );
  }

  // Teen (11-17): Modern geometric companion "Kora"
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full drop-shadow-lg">
        <circle cx="70" cy="70" r="58" fill="rgba(255,255,255,0.12)" />
        {/* Headphones */}
        <path
          d="M32 72 C32 45 108 45 108 72"
          stroke="#FBBF24"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="24" y="64" width="12" height="24" rx="6" fill="#14B8A6" />
        <rect x="104" y="64" width="12" height="24" rx="6" fill="#14B8A6" />
        {/* Head */}
        <rect x="38" y="42" width="64" height="58" rx="24" fill="#FFFFFF" />
        {/* Visor */}
        <rect x="47" y="56" width="46" height="24" rx="12" fill="#1E1B4B" />
        {/* Friendly Eyes */}
        <circle cx="60" cy="68" r="4.5" fill="#2DD4BF" />
        <circle cx="80" cy="68" r="4.5" fill="#2DD4BF" />
        {/* Smile */}
        <path
          d="M61 88 Q70 94 79 88"
          stroke="#4F46E5"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Badge */}
        <circle cx="70" cy="112" r="9" fill="#FBBF24" />
        <path d="M66 112 L69 115 L75 109" stroke="#1E1B4B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </motion.div>
  );
}

export function AnimatedAiCompanion({ ageGroup }: { ageGroup: AgeGroup }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex h-28 w-28 shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-1 rounded-full bg-teal-400/30 blur-md"
      />
      <svg viewBox="0 0 120 120" className="relative h-24 w-24 drop-shadow-md">
        <circle cx="60" cy="60" r="50" fill={ageGroup === "adult" ? "#1E293B" : "#EEF2FF"} stroke="#14B8A6" strokeWidth="3" />
        {/* Antenna / Halo */}
        <line x1="60" y1="10" x2="60" y2="22" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="60" cy="9" r="5" fill="#FBBF24" />
        {/* Face */}
        <rect
          x="30"
          y="34"
          width="60"
          height="46"
          rx="18"
          fill={ageGroup === "adult" ? "#0F172A" : "#4F46E5"}
        />
        {/* Eyes */}
        <motion.ellipse
          cx="47"
          cy="55"
          rx="4.5"
          ry="5.5"
          fill="#2DD4BF"
          animate={{ scaleY: [1, 1, 0.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.88, 0.94, 1] }}
        />
        <motion.ellipse
          cx="73"
          cy="55"
          rx="4.5"
          ry="5.5"
          fill="#2DD4BF"
          animate={{ scaleY: [1, 1, 0.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.88, 0.94, 1] }}
        />
        {/* Smile */}
        <path
          d="M50 67 Q60 74 70 67"
          stroke="#FBBF24"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Shoulders */}
        <path
          d="M34 98 C40 84 80 84 86 98"
          fill={ageGroup === "adult" ? "#14B8A6" : "#6366F1"}
        />
      </svg>
    </motion.div>
  );
}

export function LessonIllustration({
  type,
}: {
  type: LessonItem["illustrationType"];
}) {
  const palette: Record<
    LessonItem["illustrationType"],
    { bg: string; primary: string; secondary: string; accent: string }
  > = {
    cyber: { bg: "#EEF2FF", primary: "#4F46E5", secondary: "#0D9488", accent: "#F59E0B" },
    consent: { bg: "#F0FDFA", primary: "#0D9488", secondary: "#4F46E5", accent: "#F59E0B" },
    peer: { bg: "#FEFCE8", primary: "#4F46E5", secondary: "#F59E0B", accent: "#0D9488" },
    boundaries: { bg: "#F5F3FF", primary: "#6D28D9", secondary: "#0D9488", accent: "#FBBF24" },
    rights: { bg: "#F1F5F9", primary: "#312E81", secondary: "#0F766E", accent: "#F59E0B" },
    support: { bg: "#ECFDF5", primary: "#0F766E", secondary: "#4F46E5", accent: "#F59E0B" },
    story: { bg: "#FFFBEB", primary: "#4F46E5", secondary: "#14B8A6", accent: "#F59E0B" },
  };

  const c = palette[type];

  return (
    <div
      className="flex h-28 w-28 sm:h-32 sm:w-32 shrink-0 items-center justify-center rounded-2xl border border-border/60 dark:bg-slate-900/60"
      style={{ backgroundColor: undefined }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-24 w-24">
        <rect x="10" y="10" width="100" height="100" rx="22" fill={c.bg} className="dark:opacity-20" />
        <circle cx="60" cy="56" r="28" fill={c.primary} opacity="0.16" />
        <path
          d="M60 28 L84 38 V58 C84 74 74 86 60 92 C46 86 36 74 36 58 V38 Z"
          fill={c.primary}
        />
        <circle cx="60" cy="56" r="11" fill={c.secondary} />
        <path
          d="M55 56 L58.5 59.5 L66 52"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="88" cy="34" r="6" fill={c.accent} />
      </svg>
    </div>
  );
}
