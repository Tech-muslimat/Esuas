"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Lock, Play, Sparkles, ChevronRight, Info, Clock } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LessonItem } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonQuizModal } from "@/components/interactive/LessonQuizModal";

export function LearningPathPreview({ compact = false }: { compact?: boolean }) {
  const { profile, ageGroup } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const [selectedLesson, setSelectedLesson] = useState<LessonItem | null>(null);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const lessons = compact ? profile.lessons.slice(0, 4) : profile.lessons;
  const completedCount = lessons.filter((l) => l.status === "completed").length;

  const handleLessonClick = (lesson: LessonItem) => {
    if (lesson.status === "locked") {
      setLockedNotice(`Pass Lesson ${lesson.order - 1}'s quiz to unlock "${lesson.title}".`);
      return;
    }
    setLockedNotice(null);
    setSelectedLesson(lesson);
  };

  return (
    <>
      <Card
        className={cn(
          "overflow-hidden border-border/80 shadow-card",
          ageGroup === "child" && "rounded-3xl border-2 border-indigo-200/70 dark:border-indigo-500/25",
          ageGroup === "adult" && "rounded-xl"
        )}
      >
        <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/50 bg-muted/20 pb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
              {ageGroup === "child"
                ? "Story Adventure"
                : ageGroup === "adult"
                ? "Structured Curriculum"
                : "GBV Prevention Path"}
            </p>
            <CardTitle className="text-lg mt-0.5">{cfg.pathTitle}</CardTitle>
            <CardDescription className="text-xs mt-0.5">
              {completedCount} of {lessons.length} milestones completed
            </CardDescription>
          </div>
          {compact && (
            <Button variant="outline" size="sm" asChild className="rounded-xl">
              <Link href="/learning-path">
                Full Path
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-3">
          {lockedNotice && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Info className="h-4 w-4 shrink-0" />
                {lockedNotice}
              </span>
              <button type="button" onClick={() => setLockedNotice(null)} className="underline">
                Dismiss
              </button>
            </div>
          )}

          {/* Connected Vertical Journey Timeline */}
          <div className="relative pl-6 sm:pl-7 space-y-4">
            {/* Vertical Connecting Track */}
            <div
              className="absolute left-[19px] sm:left-[23px] top-5 bottom-5 w-0.5 bg-gradient-to-b from-secondary via-primary/50 to-border"
              aria-hidden="true"
            />

            {lessons.map((lesson, idx) => {
              const isCompleted = lesson.status === "completed";
              const isCurrent = lesson.status === "current";
              const isLocked = lesson.status === "locked";

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="relative"
                >
                  {/* Node Marker on Track */}
                  <div
                    className={cn(
                      "absolute -left-6 sm:-left-7 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all z-10",
                      isCompleted &&
                        "border-secondary bg-secondary text-white shadow-sm",
                      isCurrent &&
                        "border-primary bg-primary text-white ring-4 ring-primary/20 shadow-md",
                      isLocked &&
                        "border-border bg-card text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 stroke-[2.75]" />
                    ) : isCurrent ? (
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" />
                    )}
                  </div>

                  {/* Tactile Card Row */}
                  <button
                    type="button"
                    onClick={() => handleLessonClick(lesson)}
                    className={cn(
                      "ml-5 group flex w-[calc(100%-1.25rem)] items-center justify-between gap-3 border p-4 text-left transition-all",
                      ageGroup === "child"
                        ? "rounded-3xl"
                        : ageGroup === "adult"
                        ? "rounded-xl"
                        : "rounded-2xl",
                      isCompleted &&
                        "border-teal-200/70 bg-teal-50/40 hover:bg-teal-50/80 dark:border-teal-500/25 dark:bg-teal-950/15",
                      isCurrent &&
                        "border-primary/40 bg-gradient-to-r from-primary/[0.06] to-teal-500/[0.04] shadow-sm hover:border-primary hover:shadow-md",
                      isLocked &&
                        "border-border/70 bg-muted/25 opacity-75 hover:opacity-95"
                    )}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {lesson.moduleTag}
                        </span>
                        {isCurrent && (
                          <Badge className="text-[10px] py-0 px-2">Active Step</Badge>
                        )}
                      </div>
                      <p className="font-display text-sm sm:text-base font-semibold text-foreground truncate">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-muted-foreground inline-flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {lesson.durationMinutes} min
                        </span>
                        <span>•</span>
                        <span>
                          {isCompleted
                            ? "Completed"
                            : isCurrent
                            ? `${lesson.progressPercent}% complete`
                            : "Quiz-locked"}
                        </span>
                      </p>
                    </div>

                    <Badge
                      variant={isCompleted ? "success" : isCurrent ? "amber" : "outline"}
                      className="shrink-0"
                    >
                      <Sparkles className="h-3 w-3" />+{lesson.xpReward} XP
                    </Badge>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <LessonQuizModal
        lesson={selectedLesson}
        open={Boolean(selectedLesson)}
        onOpenChange={(open) => {
          if (!open) setSelectedLesson(null);
        }}
      />
    </>
  );
}
