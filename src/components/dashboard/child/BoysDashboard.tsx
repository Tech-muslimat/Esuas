"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  ChevronRight,
  HeartHandshake,
  Info,
  Play,
  ShieldCheck,
  Smile,
  Sparkles,
  Volume2,
} from "lucide-react";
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
import {
  ChildLumiCompanionCard,
  ChildProgressSummaryCard,
  ChildSafeHelpersCard,
  PathModuleCard,
  SharedFoundationSection,
  findPreviousLessonTitle,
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
    message: "It is brave to notice worry. Talking to a parent, teacher, or safe adult always helps.",
  },
  {
    id: "frustrated",
    label: "Frustrated",
    emoji: "😤",
    message: "Big feelings are normal. Try 3 slow belly breaths and talk gently about what happened.",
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
  onSelectLesson,
}: {
  profile: AgeGroupProfile;
  childName: string;
  onSelectLesson: (lesson: LessonItem) => void;
}) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  // Temporary UI-only check-in state: never persisted, never sent to Parent View.
  const [selectedFeelingId, setSelectedFeelingId] = useState<string | null>(null);
  const [checkInSkipped, setCheckInSkipped] = useState(false);

  const meta = CHILD_PATH_META.boys;
  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const boysLessons = profile.lessons.filter((l) => l.learningPathScope === "boys");

  const byId = new Map(profile.lessons.map((l) => [l.id, l]));
  const emotionLessons = ["boy-1"].map((id) => byId.get(id)).filter(Boolean) as LessonItem[];
  const bodySafetyLessons = ["boy-2", "boy-4"]
    .map((id) => byId.get(id))
    .filter(Boolean) as LessonItem[];
  const mindMattersLessons = ["boy-3"]
    .map((id) => byId.get(id))
    .filter(Boolean) as LessonItem[];
  const respectLessons = ["boy-5", "boy-6"]
    .map((id) => byId.get(id))
    .filter(Boolean) as LessonItem[];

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
                {profile.xpTotal} Stars • {profile.streakDays}-Day Streak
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
              Understand your feelings, protect your mind and body, spot danger, and practice
              respect with <strong>{profile.mascotName}</strong>.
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
          {/* Stories and Activities Header + Lock Notice */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-eswas-teal">
                Stories &amp; Activities
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Boys&apos; Safety, Emotions &amp; Respect Path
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

          {/* 1. Understanding My Emotions + Ephemeral Check-In */}
          <Card className="rounded-3xl border-2 border-eswas-teal/30 bg-[#f4fbfb] shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-tealTint text-eswas-teal">
                    <Smile className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                      Understanding My Emotions
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Every feeling is okay to notice. Talking about feelings is a sign of strength.
                    </p>
                  </div>
                </div>
                <Badge className="bg-eswas-tealTint text-eswas-teal border border-eswas-teal/25">
                  Module 1 Focus
                </Badge>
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

              <div className="grid gap-3.5">
                {emotionLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="boys"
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

          {/* 2. My Body, My Safety */}
          <Card className="rounded-3xl border-2 border-eswas-teal/20 bg-white shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-tealTint text-eswas-teal">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                    My Body, My Safety
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Body autonomy, spotting unsafe secrets, manipulation, and phone/online danger.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {bodySafetyLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="boys"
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

          {/* 3. My Mind Matters */}
          <Card className="rounded-3xl border-2 border-eswas-plum/20 bg-white shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-lavender text-eswas-plum">
                  <Brain className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                    My Mind Matters
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Caring for your mind, noticing bullying or isolation, and asking trusted adults
                    for help early.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5">
                {mindMattersLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="boys"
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

          {/* 4. Respect & Healthy Friendships */}
          <Card className="rounded-3xl border-2 border-eswas-teal/20 bg-white shadow-soft">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-coralTint text-eswas-coral">
                  <HeartHandshake className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-foreground">
                    Respect &amp; Healthy Friendships
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Listening to &ldquo;No&rdquo; right away, respecting everyone equally, and
                    getting adult help safely.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {respectLessons.map((lesson) => (
                  <PathModuleCard
                    key={lesson.id}
                    lesson={lesson}
                    previousLessonTitle={findPreviousLessonTitle(profile.lessons, lesson.id)}
                    themeVariant="boys"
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

          {/* 5. Shared Safety Foundation — For Every Child */}
          <SharedFoundationSection
            sharedLessons={sharedLessons}
            allLessons={profile.lessons}
            onSelectLesson={onSelectLesson}
            accentColor="teal"
          />
        </div>

        {/* Right Sidebar: Safe Helpers, Lumi & Personal Learning Progress */}
        <div className="lg:col-span-4 space-y-5">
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
