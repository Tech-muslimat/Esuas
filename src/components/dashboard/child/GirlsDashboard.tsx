"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Heart, Play, Sparkles, Volume2 } from "lucide-react";
import { CHILD_PATH_META } from "@/data/child-paths";
import { speakText } from "@/lib/speech";
import { AgeGroupProfile, LessonItem } from "@/types/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
} from "./ChildSharedWidgets";

const CONFIDENCE_PHRASES = [
  "My voice matters and deserves to be heard.",
  "My body belongs to me — I can say No anytime.",
  "Every girl belongs in school, learning and playing safely.",
  "Asking a trusted adult for help is always brave.",
];

export function GirlsDashboard({
  profile,
  childName,
  candySummary,
  onSelectLesson,
}: {
  profile: AgeGroupProfile;
  childName: string;
  candySummary: {
    totalCandies: number;
    completedModulesCount: number;
    totalModulesCount: number;
  };
  onSelectLesson: (lesson: LessonItem) => void;
}) {
  const [phraseIdx, setPhraseIdx] = useState<number>(0);

  const meta = CHILD_PATH_META.girls;
  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const girlsLessons = profile.lessons.filter((l) => l.learningPathScope === "girls");

  const activeStory =
    girlsLessons.find((l) => l.status === "current") ??
    sharedLessons.find((l) => l.status === "current") ??
    girlsLessons[0] ??
    profile.lessons[0];

  const completedTotal = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (completedTotal / Math.max(1, profile.lessons.length)) * 100
  );
  const sharedCompleted = sharedLessons.filter((l) => l.status === "completed").length;
  const girlsCompleted = girlsLessons.filter((l) => l.status === "completed").length;

  return (
    <div className="space-y-6">
      {/* Girls' Personalized Welcome Hero (Plum, Lavender & Coral Palette) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-eswas-plum/20 bg-gradient-to-br from-[#7a2e7e] via-[#98429c] to-[#d9614b] p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#f6e9f4]/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3.5 text-center sm:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#ffd5ca]" />
                {profile.xpTotal} Stars • 🍬 {candySummary.totalCandies} Candies
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f6e9f4] px-3 py-1 text-xs font-bold text-[#7a2e7e]">
                <span>{meta.emoji}</span>
                <span>{meta.title}</span>
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Hi {childName}! Your Voice, Your Strength
            </h2>
            <p className="text-sm sm:text-base text-white/95">
              Grow your confidence, know your body rules, protect your school dreams, and reach
              trusted adults with <strong>{profile.mascotName}</strong>.
            </p>

            {activeStory && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
                <Button
                  variant="amber"
                  size="lg"
                  className="rounded-2xl font-bold shadow-[0_4px_0_0_#b23d28] hover:-translate-y-0.5 transition-transform"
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
                    speakText(
                      `Hi ${childName}! Your voice, your strength. Let's explore a safety story with ${profile.mascotName}!`
                    )
                  }
                >
                  <Volume2 className="h-4 w-4" />
                  Listen
                </Button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label="Complete" />
            <MascotIllustration ageGroup="child" />
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Confidence & Self-Worth Daily Voice Strip */}
          <Card className="rounded-3xl border-2 border-eswas-plum/25 bg-[#fdf8fc] shadow-soft">
            <CardContent className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-lavender text-eswas-plum">
                    <Heart className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      Confidence &amp; Self-Worth
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Tap Hear It to practice speaking with a strong, calm voice.
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="rounded-xl" asChild>
                  <Link href="/learning-path">
                    Full Story Path
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="rounded-2xl border border-eswas-plum/20 bg-white p-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-semibold text-eswas-ink">
                  &ldquo;{CONFIDENCE_PHRASES[phraseIdx]}&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="rounded-xl"
                    onClick={() => speakText(CONFIDENCE_PHRASES[phraseIdx])}
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Hear It
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="rounded-xl text-xs text-eswas-plum"
                    onClick={() =>
                      setPhraseIdx((prev) => (prev + 1) % CONFIDENCE_PHRASES.length)
                    }
                  >
                    Next Phrase
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Girls' Module-Based Duolingo-Inspired Journey */}
          <ChildJourneyMap
            lessons={girlsLessons}
            allLessons={profile.lessons}
            variant="girls"
            headerTag="Girls' Learning Path"
            headerTitle="Confidence, Boundaries, School & Rights"
            headerSubtitle="Story • Learn • Explore • Choose • Quiz • Remember • Reward"
            onSelectLesson={onSelectLesson}
          />

          {/* Shared Safety Foundation — For Every Child */}
          <div className="pt-2">
            <Badge className="mb-2 bg-eswas-lavender text-eswas-plum border border-eswas-plum/20">
              Equal Safety Foundation
            </Badge>
            <ChildJourneyMap
              lessons={sharedLessons}
              allLessons={profile.lessons}
              variant="shared"
              headerTag="Shared Core"
              headerTitle="Shared Safety Foundation — For Every Child"
              headerSubtitle="Home, classroom, walking to school, market, minibus, and family phone safety."
              onSelectLesson={onSelectLesson}
            />
          </div>
        </div>

        {/* Right Sidebar: Candy Jar, Safe Helpers, Lumi & Progress */}
        <div className="lg:col-span-4 space-y-5">
          <CandyJarWidget
            totalCandies={candySummary.totalCandies}
            totalGoalCandies={candySummary.totalModulesCount}
            completedModulesCount={candySummary.completedModulesCount}
            totalModulesCount={candySummary.totalModulesCount}
            variant="girls"
            childName={childName}
          />
          <ChildSafeHelpersCard accent="coral" />
          <ChildLumiCompanionCard
            mascotName={profile.mascotName}
            description="Ask Lumi about your strong voice, body rules, staying in school, or reaching trusted adults."
            starterPrompt="How can I use a strong voice to say No?"
            variant="girls"
          />
          <ChildProgressSummaryCard
            profile={profile}
            pathLabel="Girls' Path"
            pathLessonsCount={girlsLessons.length}
            pathCompletedCount={girlsCompleted}
            sharedLessonsCount={sharedLessons.length}
            sharedCompletedCount={sharedCompleted}
          />
        </div>
      </div>
    </div>
  );
}
