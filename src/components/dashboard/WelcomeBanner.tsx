"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Target, Award, Volume2 } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LANGUAGE_STRINGS } from "@/lib/i18n";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { MascotIllustration } from "./Illustrations";

export function WelcomeBanner() {
  const { profile, ageGroup, accessibility } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const t = LANGUAGE_STRINGS[accessibility.language];

  const dailyPct = Math.min(
    100,
    Math.round((profile.dailyCompletedMinutes / profile.dailyGoalMinutes) * 100)
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative overflow-hidden border border-white/15 bg-gradient-to-br px-6 py-5 sm:px-7 sm:py-6 text-white shadow-card",
        cfg.bannerGradient,
        cfg.cardRadius
      )}
    >
      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Award className="h-3.5 w-3.5 text-[#ffd5ca]" />
              Level {profile.level} • {profile.levelTitle}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-eswas-coral/25 px-3 py-1 text-xs font-semibold text-[#ffe2da]">
              <Flame className="h-3.5 w-3.5 text-[#ffd5ca]" />
              {profile.streakDays}-day streak
            </span>
            {accessibility.readAloudEnabled && (
              <button
                type="button"
                onClick={() => speakText(`${t.welcomeHeadline} ${profile.mascotGreeting}`)}
                className="inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 px-2.5 py-1 text-xs font-medium transition-colors"
                aria-label="Read welcome message aloud"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug">
            {t.welcomeHeadline}
          </h2>

          <div className="max-w-sm space-y-1.5 pt-0.5">
            <div className="flex items-center justify-between text-xs text-white/85">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Target className="h-3.5 w-3.5 text-teal-300" />
                Daily Goal
              </span>
              <span>
                {profile.dailyCompletedMinutes} / {profile.dailyGoalMinutes} min
              </span>
            </div>
            <Progress
              value={dailyPct}
              className="h-2 bg-white/20"
              indicatorClassName="bg-teal-300"
            />
          </div>
        </div>

        <div className="hidden sm:flex flex-col items-center gap-1.5 shrink-0">
          <MascotIllustration ageGroup={ageGroup} />
          <span className="text-[11px] font-medium text-white/80">
            {profile.mascotName}
          </span>
        </div>
      </div>
    </motion.section>
  );
}
