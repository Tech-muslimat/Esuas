"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Heart,
  Info,
  Play,
  Scale,
  Shield,
  Sparkles,
  Volume2,
} from "lucide-react";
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
import {
  ChildLumiCompanionCard,
  ChildProgressSummaryCard,
  ChildSafeHelpersCard,
  PathModuleCard,
  SharedFoundationSection,
  findPreviousLessonTitle,
} from "./ChildSharedWidgets";

const CONFIDENCE_PHRASES = [
  "My voice matters and deserves to be heard.",
  "My body belongs to me — I can say No anytime.",
  "Asking a trusted adult for help is always brave.",
];

export function GirlsDashboard({
  profile,
  childName,
  onSelectLesson,
}: {
  profile: AgeGroupProfile;
  childName: string;
  onSelectLesson: (lesson: LessonItem) => void;
}) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [phraseIdx, setPhraseIdx] = useState<number>(0);

  const meta = CHILD_PATH_META.girls;
  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const girlsLessons = profile.lessons.filter((l) => l.learningPathScope === "girls");

  const byId = new Map(profile.lessons.map((l) => [l.id, l]));
  const confidenceLessons = ["girl-1"].map((id) => byId.get(id)).filter(Boolean) as LessonItem[];
  const boundaryLessons = ["girl-2", "girl-3"]
    .map((id) => byId.get(id))
    .filter(Boolean) as LessonItem[];
  const rightsLessons = ["girl-4", "girl-5"]
    .map((id) => byId.get(id))
    .filter(Boolean) as LessonItem[];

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
                {profile.xpTotal} Stars • {profile.streakDays}-Day Streak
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
              Grow your confidence, know your body rules, spot unfair tricks, and explore your
              rights with <strong>{profile.mascotName}</strong>.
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
          {/* Stories and Activities Header + Lock Notice */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-eswas-plum">
                Stories &amp; Activities
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Girls&apos; Empowerment &amp; Safety Journey
              </h3>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl" asChild>
              <Link href="/learning-path">
                Full Story Path
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {lockedNotice && (
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-eswas-coral/35 bg-eswas-coralTint px-4 py-3 text-xs text-[#9b311b]">
              <span className="inline-flex items-center gap-2 font-medium">
                <Info className="h-4 w-4 shrink-0" />
                {lockedNotice}
              </span>
              <button
                type="button"
                onClick={() => setLockedNotice(null)}
                className="underline font-semibold"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 1. Confidence & Self-Worth */}
          <Card className="rounded-3xl border-2 border-eswas-plum/25 bg-[#fdf8fc] shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-lavender text-eswas-plum">
                    <Heart className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                      Confidence &amp; Self-Worth
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Your ideas, feelings, and voice matter every day.
                    </p>
                  </div>
                </div>
                <Badge className="bg-eswas-lavender text-eswas-plum border border-eswas-plum/20">
                  Confidence Builder
                </Badge>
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
                    Next Affirmation
                  </Button>
                </div>
              </div>

              <div className="grid gap-3.5">
                {confidenceLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="girls"
                    onSelect={(selected) => {
                      setLockedNotice(null);
                      onSelectLesson(selected);
                    }}
                    onLockedNotice={(msg) => setLockedNotice(msg)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 2. My Body, My Boundaries */}
          <Card className="rounded-3xl border-2 border-eswas-plum/20 bg-white shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-coralTint text-eswas-coral">
                  <Shield className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                    My Body, My Boundaries
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Personal space rules, spotting tricks, and stepping away safely.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {boundaryLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="girls"
                    onSelect={(selected) => {
                      setLockedNotice(null);
                      onSelectLesson(selected);
                    }}
                    onLockedNotice={(msg) => setLockedNotice(msg)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 3. My Rights & Safety */}
          <Card className="rounded-3xl border-2 border-eswas-plum/20 bg-white shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-lavender text-eswas-plum">
                  <Scale className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                    My Rights &amp; Safety
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Fair treatment, child rights, and reaching trusted adult helpers.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {rightsLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="girls"
                    onSelect={(selected) => {
                      setLockedNotice(null);
                      onSelectLesson(selected);
                    }}
                    onLockedNotice={(msg) => setLockedNotice(msg)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 4. Shared Safety Foundation — For Every Child */}
          <SharedFoundationSection
            sharedLessons={sharedLessons}
            allLessons={profile.lessons}
            onSelectLesson={onSelectLesson}
            accentColor="plum"
          />
        </div>

        {/* Right Sidebar: Safe Helpers, Lumi & Personal Learning Progress */}
        <div className="lg:col-span-4 space-y-5">
          <ChildSafeHelpersCard accent="coral" />
          <ChildLumiCompanionCard
            mascotName={profile.mascotName}
            description="Ask Lumi about your strong voice, body rules, or what to do if someone breaks a safety rule."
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
