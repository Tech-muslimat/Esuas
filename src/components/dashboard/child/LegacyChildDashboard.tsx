"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, Sparkles, Volume2 } from "lucide-react";
import { speakText } from "@/lib/speech";
import { AgeGroupProfile, ChildLearningPath, LessonItem } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import {
  MascotIllustration,
  ProgressRing,
} from "@/components/dashboard/Illustrations";
import { CandyJarWidget } from "./CandyJarWidget";
import { ChildJourneyMap } from "./ChildJourneyMap";
import {
  ChildLumiCompanionCard,
  ChildProgressSummaryCard,
  ChildSafeHelpersCard,
  LegacyPathChooserBanner,
} from "./ChildSharedWidgets";

export function LegacyChildDashboard({
  profile,
  childName,
  candySummary,
  onChoosePath,
  onSelectLesson,
}: {
  profile: AgeGroupProfile;
  childName: string;
  candySummary: {
    totalCandies: number;
    completedModulesCount: number;
    totalModulesCount: number;
  };
  onChoosePath: (path: ChildLearningPath) => void;
  onSelectLesson: (lesson: LessonItem) => void;
}) {
  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const activeStory =
    sharedLessons.find((l) => l.status === "current") ?? sharedLessons[0];
  const sharedCompleted = sharedLessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (sharedCompleted / Math.max(1, sharedLessons.length)) * 100
  );

  return (
    <div className="space-y-6">
      <LegacyPathChooserBanner childName={childName} onChoosePath={onChoosePath} />

      {/* Shared Safety Foundation Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-eswas-plum via-[#8d3b8f] to-eswas-teal p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-eswas-coral/25 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3.5 text-center sm:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#ffd5ca]" />
                {profile.xpTotal} Stars • 🍬 {candySummary.totalCandies} Candies
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-bold">
                <span aria-hidden="true">🌱</span>
                <span>Shared Safety Foundation</span>
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Hi {childName}! Your Body &amp; Safety Adventure
            </h2>
            <p className="text-sm sm:text-base text-white/90">
              Learn respect, safe boundaries, and who your trusted grown-up helpers are with{" "}
              <strong>{profile.mascotName}</strong>.
            </p>

            {activeStory && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
                <Button
                  variant="amber"
                  size="lg"
                  className="rounded-2xl font-bold shadow-[0_4px_0_0_#c24c32] hover:-translate-y-0.5 transition-transform"
                  onClick={() => onSelectLesson(activeStory)}
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play: {activeStory.title}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-2xl bg-white/15 border-white/30 text-white hover:bg-white/25"
                  onClick={() =>
                    speakText(`Hi ${childName}! ${profile.mascotGreeting}`)
                  }
                >
                  <Volume2 className="h-4 w-4" />
                  Listen
                </Button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label="Stories" />
            <MascotIllustration ageGroup="child" />
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8">
          <ChildJourneyMap
            lessons={sharedLessons}
            allLessons={profile.lessons}
            variant="shared"
            headerTag="Shared Core"
            headerTitle="Shared Safety Foundation — For Every Child"
            headerSubtitle="Story • Learn • Explore • Choose • Quiz • Remember • Reward"
            onSelectLesson={onSelectLesson}
          />
        </div>

        <div className="lg:col-span-4 space-y-5">
          <CandyJarWidget
            totalCandies={candySummary.totalCandies}
            totalGoalCandies={candySummary.totalModulesCount}
            completedModulesCount={candySummary.completedModulesCount}
            totalModulesCount={candySummary.totalModulesCount}
            variant="shared"
            childName={childName}
          />
          <ChildSafeHelpersCard accent="coral" />
          <ChildLumiCompanionCard
            mascotName={profile.mascotName}
            description="Simple answers about body autonomy & safe secrets."
            variant="shared"
          />
          <ChildProgressSummaryCard
            profile={profile}
            sharedLessonsCount={sharedLessons.length}
            sharedCompletedCount={sharedCompleted}
          />
        </div>
      </div>
    </div>
  );
}
