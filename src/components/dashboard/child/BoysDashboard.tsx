"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Play, Smile, Sparkles, Volume2 } from "lucide-react";
import { CHILD_PATH_META } from "@/data/child-paths";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";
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

const FEELINGS_CHECK_IN: {
  id: string;
  label: string;
  emoji: string;
  message: string;
}[] = [
  {
    id: "happy",
    label: "Happy",
    emoji: "😊",
    message: "Awesome! Share your good energy with kind words and safe play today.",
  },
  {
    id: "calm",
    label: "Calm",
    emoji: "😌",
    message: "Feeling calm helps your mind stay clear and ready to learn.",
  },
  {
    id: "worried",
    label: "Worried",
    emoji: "😟",
    message:
      "It is brave to notice worry. Talking to a parent, teacher, or safe adult always helps.",
  },
  {
    id: "frustrated",
    label: "Frustrated",
    emoji: "😤",
    message:
      "Big feelings are normal. Try 3 slow belly breaths and talk gently about what happened.",
  },
  {
    id: "proud",
    label: "Proud",
    emoji: "🌟",
    message: "Great job! Being respectful and speaking up safely are reasons to feel proud.",
  },
];

export function BoysDashboard({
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
  // Temporary UI-only check-in state: never persisted, never sent to Parent View.
  const [selectedFeelingId, setSelectedFeelingId] = useState<string | null>(null);
  const [checkInSkipped, setCheckInSkipped] = useState(false);

  const meta = CHILD_PATH_META.boys;
  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const boysLessons = profile.lessons.filter((l) => l.learningPathScope === "boys");

  const activeStory =
    boysLessons.find((l) => l.status === "current") ??
    sharedLessons.find((l) => l.status === "current") ??
    boysLessons[0] ??
    profile.lessons[0];

  const completedTotal = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (completedTotal / Math.max(1, profile.lessons.length)) * 100
  );
  const sharedCompleted = sharedLessons.filter((l) => l.status === "completed").length;
  const boysCompleted = boysLessons.filter((l) => l.status === "completed").length;

  const activeFeeling = FEELINGS_CHECK_IN.find((f) => f.id === selectedFeelingId) ?? null;

  return (
    <div className="space-y-6">
      {/* Boys' Personalized Welcome Hero (Teal, Teal Tint, Plum & Coral Palette) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-eswas-teal/25 bg-gradient-to-br from-[#0e7c86] via-[#136073] to-[#7a2e7e] p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#e0f3f4]/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3.5 text-center sm:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#ffd5ca]" />
                {profile.xpTotal} Stars • 🍬 {candySummary.totalCandies} Candies
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e0f3f4] px-3 py-1 text-xs font-bold text-[#0e7c86]">
                <span>{meta.emoji}</span>
                <span>{meta.title}</span>
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Hi {childName}! Kind, Brave &amp; Safe Every Day
            </h2>
            <p className="text-sm sm:text-base text-white/95">
              Understand your feelings, protect your mind and body, stand against bullying, and
              practice respect with <strong>{profile.mascotName}</strong>.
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
                      `Hi ${childName}! Kind, brave, and safe every day. Let's explore a story with ${profile.mascotName}!`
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
          {/* Understanding My Emotions + Ephemeral Feelings Check-In */}
          <Card className="rounded-3xl border-2 border-eswas-teal/30 bg-[#f4fbfb] shadow-soft">
            <CardContent className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-tealTint text-eswas-teal">
                    <Smile className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      Understanding My Emotions
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Every feeling is okay to notice—talking about feelings shows real strength.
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

              {!checkInSkipped ? (
                <div className="rounded-2xl border border-eswas-teal/20 bg-white p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-foreground">
                      How are you feeling right now? (Optional — just for you)
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFeelingId(null);
                        setCheckInSkipped(true);
                      }}
                      className="text-xs font-semibold text-muted-foreground underline hover:text-foreground"
                    >
                      Skip for now
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {FEELINGS_CHECK_IN.map((feeling) => {
                      const active = selectedFeelingId === feeling.id;
                      return (
                        <button
                          key={feeling.id}
                          type="button"
                          onClick={() => setSelectedFeelingId(feeling.id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 text-xs font-bold transition min-h-[40px]",
                            active
                              ? "border-eswas-teal bg-eswas-teal text-white shadow-sm"
                              : "border-border bg-background text-foreground hover:border-eswas-teal/50"
                          )}
                        >
                          <span aria-hidden="true">{feeling.emoji}</span>
                          <span>{feeling.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeFeeling && (
                    <div className="rounded-xl bg-eswas-tealTint/70 px-3.5 py-2.5 text-xs text-foreground leading-relaxed flex flex-wrap items-center justify-between gap-2">
                      <span>{activeFeeling.message}</span>
                      <button
                        type="button"
                        onClick={() => speakText(activeFeeling.message)}
                        className="inline-flex items-center gap-1 font-bold text-eswas-teal hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Listen
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-border bg-white/80 px-4 py-2.5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Feelings check-in skipped — jump straight into your stories!</span>
                  <button
                    type="button"
                    onClick={() => setCheckInSkipped(false)}
                    className="font-semibold text-eswas-teal underline"
                  >
                    Show check-in
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Boys' Module-Based Duolingo-Inspired Journey */}
          <ChildJourneyMap
            lessons={boysLessons}
            allLessons={profile.lessons}
            variant="boys"
            headerTag="Boys' Learning Path"
            headerTitle="Emotions, Body Safety, Mind, Respect & Speaking Up"
            headerSubtitle="Story • Learn • Explore • Choose • Quiz • Remember • Reward"
            onSelectLesson={onSelectLesson}
          />

          {/* Shared Safety Foundation — For Every Child */}
          <div className="pt-2">
            <Badge className="mb-2 bg-eswas-tealTint text-eswas-teal border border-eswas-teal/25">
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
            variant="boys"
            childName={childName}
          />
          <ChildSafeHelpersCard accent="teal" />
          <ChildLumiCompanionCard
            mascotName={profile.mascotName}
            description="Ask Lumi about big feelings, staying safe online, or how to help a friend by getting a trusted adult."
            starterPrompt="What should I do if a friend or classmate is scared?"
            variant="boys"
          />
          <ChildProgressSummaryCard
            profile={profile}
            pathLabel="Boys' Path"
            pathLessonsCount={boysLessons.length}
            pathCompletedCount={boysCompleted}
            sharedLessonsCount={sharedLessons.length}
            sharedCompletedCount={sharedCompleted}
          />
        </div>
      </div>
    </div>
  );
}
