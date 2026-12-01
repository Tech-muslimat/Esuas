"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Lock,
  Play,
  Sparkles,
  Trophy,
  ChevronRight,
  Info,
} from "lucide-react";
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

  const lessonsToShow = compact ? profile.lessons : profile.lessons;

  const handleLessonClick = (lesson: LessonItem) => {
    if (lesson.status === "locked") {
      setLockedNotice(
        `Pass the quiz in Lesson ${lesson.order - 1} to unlock "${lesson.title}".`
      );
      return;
    }
    setLockedNotice(null);
    setSelectedLesson(lesson);
  };

  // Gentle Duolingo-style alternating horizontal offsets on larger screens
  const curveOffsets = ["sm:ml-0", "sm:ml-10", "sm:ml-20", "sm:ml-10", "sm:ml-0"];

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              {cfg.pathTitle}
              <Badge variant="amber">
                <Trophy className="h-3 w-3" />
                Quiz-Gated
              </Badge>
            </CardTitle>
            <CardDescription className="mt-1">
              Complete each lesson quiz to unlock the next milestone and earn XP.
            </CardDescription>
          </div>
          {compact && (
            <Button variant="ghost" size="sm" asChild>
              <Link href="/learning-path">
                Full Path
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </CardHeader>

        <CardContent className="space-y-4">
          {lockedNotice && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
              <span className="inline-flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0" />
                {lockedNotice}
              </span>
              <button
                type="button"
                onClick={() => setLockedNotice(null)}
                className="text-xs underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="relative space-y-3 py-1">
            {lessonsToShow.map((lesson, idx) => {
              const isCompleted = lesson.status === "completed";
              const isCurrent = lesson.status === "current";
              const isLocked = lesson.status === "locked";
              const offsetClass = curveOffsets[idx % curveOffsets.length];

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  className={cn("relative", offsetClass)}
                >
                  <button
                    type="button"
                    onClick={() => handleLessonClick(lesson)}
                    className={cn(
                      "group flex w-full items-center gap-4 rounded-2xl border p-3.5 text-left transition-all",
                      isCompleted &&
                        "border-teal-200/80 bg-teal-50/50 hover:bg-teal-50 dark:border-teal-500/25 dark:bg-teal-950/20 dark:hover:bg-teal-950/35",
                      isCurrent &&
                        "border-primary bg-primary/5 ring-2 ring-primary/20 hover:bg-primary/10 shadow-sm",
                      isLocked &&
                        "border-border/70 bg-muted/40 opacity-75 hover:opacity-95"
                    )}
                  >
                    {/* Node Circle */}
                    <div
                      className={cn(
                        "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display font-bold shadow-sm transition-transform group-hover:scale-105",
                        isCompleted && "bg-secondary text-secondary-foreground",
                        isCurrent && "bg-primary text-primary-foreground",
                        isLocked && "bg-muted text-muted-foreground"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5 stroke-[2.5]" />
                      ) : isCurrent ? (
                        <Play className="h-5 w-5 fill-current" />
                      ) : (
                        <Lock className="h-4.5 w-4.5" size={18} />
                      )}
                    </div>

                    {/* Lesson Meta */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Step {lesson.order} • {lesson.moduleTag}
                        </span>
                        {isCurrent && (
                          <Badge className="text-[10px] py-0 px-2">Active</Badge>
                        )}
                      </div>
                      <p className="mt-0.5 font-display text-sm sm:text-base font-semibold text-foreground truncate">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {lesson.shortDescription}
                      </p>
                    </div>

                    {/* XP Pill */}
                    <div className="shrink-0 text-right">
                      <Badge
                        variant={isCompleted ? "success" : isCurrent ? "amber" : "outline"}
                      >
                        <Sparkles className="h-3 w-3" />+{lesson.xpReward} XP
                      </Badge>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {isCompleted
                          ? "Completed"
                          : isCurrent
                          ? `${lesson.progressPercent}% done`
                          : "Locked"}
                      </p>
                    </div>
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
