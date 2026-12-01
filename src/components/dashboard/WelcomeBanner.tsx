"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles, Target, Award } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { MascotIllustration } from "./Illustrations";

export function WelcomeBanner() {
  const { profile, ageGroup } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const dailyPct = Math.min(
    100,
    Math.round((profile.dailyCompletedMinutes / profile.dailyGoalMinutes) * 100)
  );
  const levelPct = Math.min(
    100,
    Math.round((profile.xpTotal / profile.xpToNextLevel) * 100)
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn(
        "relative overflow-hidden border border-white/15 bg-gradient-to-br p-6 sm:p-7 text-white shadow-card",
        cfg.bannerGradient,
        cfg.cardRadius
      )}
    >
      {/* Subtle geometric accent */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-14 left-1/3 h-40 w-40 rounded-full bg-teal-400/15 blur-2xl" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Award className="h-3.5 w-3.5 text-amber-300" />
              Level {profile.level} • {profile.levelTitle}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/30 px-3 py-1 text-xs font-semibold text-amber-200">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              {profile.streakDays}-day streak
            </span>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
              {cfg.welcomeSubtext}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-white/85">
              {profile.mascotGreeting}
            </p>
          </div>

          {/* Level & Daily Goal Bars */}
          <div className="grid gap-4 sm:grid-cols-2 pt-1">
            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Level Progress
                </span>
                <span>
                  {profile.xpTotal} / {profile.xpToNextLevel} XP
                </span>
              </div>
              <Progress
                value={levelPct}
                className="h-2 bg-white/20"
                indicatorClassName="bg-amber-400"
              />
            </div>

            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-teal-300" />
                  Daily Learning Goal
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
        </div>

        {/* Friendly Mascot */}
        <div className="flex items-center gap-4 md:flex-col md:items-center shrink-0 self-start md:self-center">
          <MascotIllustration ageGroup={ageGroup} />
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            Guide: {profile.mascotName}
          </span>
        </div>
      </div>
    </motion.section>
  );
}
