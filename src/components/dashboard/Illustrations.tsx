"use client";

import React from "react";
import { motion } from "framer-motion";
import { AgeGroup, LessonItem } from "@/types/dashboard";

export function ProgressRing({
  value,
  size = 76,
  strokeWidth = 7,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#FBBF24"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="font-display text-sm font-bold leading-none">{clamped}%</span>
        {label && <span className="text-[9px] text-white/80 mt-0.5">{label}</span>}
      </div>
    </div>
  );
}

export function MascotIllustration({ ageGroup }: { ageGroup: AgeGroup }) {
  if (ageGroup === "adult") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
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
    return (
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full drop-shadow-lg">
          <circle cx="70" cy="70" r="58" fill="rgba(255,255,255,0.16)" />
          <polygon points="42,38 54,22 60,42" fill="#FBBF24" />
          <polygon points="98,38 86,22 80,42" fill="#FBBF24" />
          <ellipse cx="70" cy="78" rx="38" ry="40" fill="#FEF3C7" />
          <ellipse cx="70" cy="86" rx="26" ry="26" fill="#FFFFFF" />
          <circle cx="55" cy="66" r="11" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3" />
          <circle cx="85" cy="66" r="11" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3" />
          <circle cx="56" cy="66" r="5" fill="#1E1B4B" />
          <circle cx="86" cy="66" r="5" fill="#1E1B4B" />
          <circle cx="58" cy="64" r="1.8" fill="#FFFFFF" />
          <circle cx="88" cy="64" r="1.8" fill="#FFFFFF" />
          <polygon points="65,74 75,74 70,82" fill="#F59E0B" />
          <path
            d="M44 92 Q70 102 96 92"
            stroke="#14B8A6"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>
    );
  }

  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full drop-shadow-lg">
        <circle cx="70" cy="70" r="58" fill="rgba(255,255,255,0.12)" />
        <path
          d="M32 72 C32 45 108 45 108 72"
          stroke="#FBBF24"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="24" y="64" width="12" height="24" rx="6" fill="#14B8A6" />
        <rect x="104" y="64" width="12" height="24" rx="6" fill="#14B8A6" />
        <rect x="38" y="42" width="64" height="58" rx="24" fill="#FFFFFF" />
        <rect x="47" y="56" width="46" height="24" rx="12" fill="#1E1B4B" />
        <circle cx="60" cy="68" r="4.5" fill="#2DD4BF" />
        <circle cx="80" cy="68" r="4.5" fill="#2DD4BF" />
        <path
          d="M61 88 Q70 94 79 88"
          stroke="#4F46E5"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="70" cy="112" r="9" fill="#FBBF24" />
        <path
          d="M66 112 L69 115 L75 109"
          stroke="#1E1B4B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}

export function AnimatedAiCompanion({ ageGroup }: { ageGroup: AgeGroup }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex h-24 w-24 shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-1 rounded-full bg-teal-400/30 blur-md"
      />
      <svg viewBox="0 0 120 120" className="relative h-22 w-22 drop-shadow-md">
        <circle
          cx="60"
          cy="60"
          r="50"
          fill={ageGroup === "adult" ? "#1E293B" : "#EEF2FF"}
          stroke="#14B8A6"
          strokeWidth="3"
        />
        <line
          x1="60"
          y1="10"
          x2="60"
          y2="22"
          stroke="#F59E0B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="9" r="5" fill="#FBBF24" />
        <rect
          x="30"
          y="34"
          width="60"
          height="46"
          rx="18"
          fill={ageGroup === "adult" ? "#0F172A" : "#4F46E5"}
        />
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
        <path
          d="M50 67 Q60 74 70 67"
          stroke="#FBBF24"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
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
  return (
    <div
      className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-gradient-to-br from-indigo-50 to-teal-50 dark:from-indigo-950/40 dark:to-teal-950/30"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-20 w-20">
        {type === "cyber" && (
          <>
            <rect x="26" y="48" width="68" height="48" rx="14" fill="#4F46E5" />
            <path
              d="M42 48 V36 C42 25 78 25 78 36 V48"
              stroke="#0D9488"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="60" cy="69" r="8" fill="#FBBF24" />
            <rect x="57" y="74" width="6" height="11" rx="3" fill="#FBBF24" />
          </>
        )}
        {type === "consent" && (
          <>
            <rect x="18" y="26" width="52" height="36" rx="14" fill="#4F46E5" />
            <rect x="50" y="54" width="52" height="36" rx="14" fill="#0D9488" />
            <path
              d="M66 72 L73 79 L87 65"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="44" cy="44" r="6" fill="#FBBF24" />
          </>
        )}
        {type === "rights" && (
          <>
            <line x1="60" y1="24" x2="60" y2="94" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" />
            <line x1="28" y1="40" x2="92" y2="40" stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />
            <path d="M24 62 Q35 76 46 62 Z" fill="#FBBF24" />
            <path d="M74 62 Q85 76 96 62 Z" fill="#FBBF24" />
            <rect x="42" y="90" width="36" height="8" rx="4" fill="#4F46E5" />
          </>
        )}
        {type === "support" && (
          <>
            <circle cx="60" cy="60" r="34" fill="#0D9488" opacity="0.2" />
            <path
              d="M60 88 C60 88 28 69 28 47 C28 36 37 28 47 28 C53 28 57 31 60 36 C63 31 67 28 73 28 C83 28 92 36 92 47 C92 69 60 88 60 88 Z"
              fill="#0D9488"
            />
            <circle cx="60" cy="54" r="9" fill="#FBBF24" />
          </>
        )}
        {(type === "boundaries" || type === "peer") && (
          <>
            <circle cx="44" cy="52" r="16" fill="#4F46E5" />
            <circle cx="76" cy="52" r="16" fill="#0D9488" />
            <path d="M22 92 C26 74 62 74 66 92" fill="#4F46E5" opacity="0.85" />
            <path d="M54 92 C58 74 94 74 98 92" fill="#0D9488" opacity="0.85" />
            <circle cx="60" cy="28" r="7" fill="#FBBF24" />
          </>
        )}
        {type === "story" && (
          <>
            <rect x="22" y="28" width="36" height="62" rx="8" fill="#4F46E5" />
            <rect x="62" y="28" width="36" height="62" rx="8" fill="#0D9488" />
            <polygon points="60,16 64,26 74,26 66,32 69,42 60,36 51,42 54,32 46,26 56,26" fill="#FBBF24" />
          </>
        )}
      </svg>
    </div>
  );
}
