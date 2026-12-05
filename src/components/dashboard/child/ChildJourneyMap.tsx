"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Check,
  Clock,
  Info,
  Lock,
  Play,
  Sparkles,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LessonItem } from "@/types/dashboard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LessonIllustration } from "@/components/dashboard/Illustrations";
import { findPreviousLessonTitle } from "./ChildSharedWidgets";

interface ModuleGroup {
  moduleId: string;
  moduleTitle: string;
  lessons: LessonItem[];
}

export function ChildJourneyMap({
  lessons,
  allLessons,
  variant = "girls",
  headerTag,
  headerTitle,
  headerSubtitle,
  onSelectLesson,
}: {
  lessons: LessonItem[];
  allLessons: LessonItem[];
  variant?: "girls" | "boys" | "shared";
  headerTag: string;
  headerTitle: string;
  headerSubtitle?: string;
  onSelectLesson: (lesson: LessonItem) => void;
}) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const moduleGroups = useMemo<ModuleGroup[]>(() => {
    const groups: ModuleGroup[] = [];
    const indexById = new Map<string, number>();

    lessons.forEach((lesson) => {
      const existingIdx = indexById.get(lesson.moduleId);
      if (existingIdx !== undefined) {
        groups[existingIdx].lessons.push(lesson);
      } else {
        indexById.set(lesson.moduleId, groups.length);
        groups.push({
          moduleId: lesson.moduleId,
          moduleTitle: lesson.moduleTitle,
          lessons: [lesson],
        });
      }
    });

    return groups;
  }, [lessons]);

  const isBoys = variant === "boys";
  const isShared = variant === "shared";

  const handleNodeClick = (lesson: LessonItem) => {
    if (lesson.status === "locked") {
      const scopeLessons = allLessons.filter(
        (l) => (l.learningPathScope ?? "shared") === (lesson.learningPathScope ?? "shared")
      );
      const prevTitle = findPreviousLessonTitle(scopeLessons, lesson.id);
      setLockedNotice(
        prevTitle
          ? `Pass "${prevTitle}"'s quiz first to unlock "${lesson.title}".`
          : `Complete the previous story's quiz to unlock "${lesson.title}".`
      );
      return;
    }
    setLockedNotice(null);
    onSelectLesson(lesson);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p
            className={cn(
              "text-[11px] font-bold uppercase tracking-wider",
              isBoys
                ? "text-eswas-teal"
                : isShared
                ? "text-eswas-coral"
                : "text-eswas-plum"
            )}
          >
            {headerTag}
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
            {headerTitle}
          </h3>
          {headerSubtitle && (
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              {headerSubtitle}
            </p>
          )}
        </div>
        <Badge
          variant="outline"
          className={cn(
            "font-bold",
            isBoys
              ? "border-eswas-teal/30 bg-eswas-tealTint/60 text-eswas-teal"
              : "border-eswas-plum/30 bg-eswas-lavender/60 text-eswas-plum"
          )}
        >
          {lessons.filter((l) => l.status === "completed").length}/{lessons.length} Completed
        </Badge>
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

      <div className="space-y-5">
        {moduleGroups.map((group, groupIdx) => {
          const completedInModule = group.lessons.filter(
            (l) => l.status === "completed"
          ).length;
          const moduleDone =
            group.lessons.length > 0 && completedInModule === group.lessons.length;

          return (
            <Card
              key={group.moduleId}
              className={cn(
                "rounded-3xl border-2 overflow-hidden shadow-soft",
                moduleDone
                  ? "border-secondary/40 bg-gradient-to-b from-eswas-tealTint/35 to-white"
                  : isBoys
                  ? "border-eswas-teal/25 bg-white"
                  : "border-eswas-plum/20 bg-white"
              )}
            >
              {/* Module Banner Header */}
              <div
                className={cn(
                  "flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b",
                  moduleDone
                    ? "bg-eswas-tealTint/70 border-secondary/25"
                    : isBoys
                    ? "bg-[#e0f3f4]/50 border-eswas-teal/15"
                    : "bg-[#f6e9f4]/70 border-eswas-plum/15"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-xl text-xs font-extrabold text-white",
                      moduleDone
                        ? "bg-secondary"
                        : isBoys
                        ? "bg-eswas-teal"
                        : "bg-eswas-plum"
                    )}
                  >
                    {moduleDone ? <Check className="h-4 w-4 stroke-[2.75]" /> : groupIdx + 1}
                  </span>
                  <h4 className="font-display text-sm sm:text-base font-bold text-foreground">
                    {group.moduleTitle}
                  </h4>
                </div>
                <Badge variant={moduleDone ? "success" : "outline"} className="text-[11px]">
                  {moduleDone
                    ? "Module Star Earned ★"
                    : `${completedInModule}/${group.lessons.length} Lessons`}
                </Badge>
              </div>

              {/* Winding Path Nodes */}
              <CardContent className="p-5 sm:p-6">
                <div className="relative space-y-4">
                  {/* Connecting Path Line */}
                  <div
                    className={cn(
                      "absolute left-7 top-6 bottom-6 w-1 rounded-full",
                      moduleDone
                        ? "bg-secondary/40"
                        : isBoys
                        ? "bg-eswas-teal/20"
                        : "bg-eswas-plum/20"
                    )}
                    aria-hidden="true"
                  />

                  {group.lessons.map((lesson, idx) => {
                    const isCompleted = lesson.status === "completed";
                    const isCurrent = lesson.status === "current";
                    const isLocked = lesson.status === "locked";
                    const stepOffset =
                      idx % 3 === 1 ? "sm:pl-4" : idx % 3 === 2 ? "sm:pl-2" : "";

                    return (
                      <motion.div
                        key={lesson.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.04 }}
                        className={cn("relative flex items-center gap-4", stepOffset)}
                      >
                        {/* Tactile Circular Path Node */}
                        <button
                          type="button"
                          onClick={() => handleNodeClick(lesson)}
                          aria-label={`Open ${lesson.title}`}
                          className={cn(
                            "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 transition-transform active:scale-95",
                            isCompleted &&
                              "border-white bg-secondary text-white shadow-[0_4px_0_0_#095960] hover:-translate-y-0.5",
                            isCurrent &&
                              (isBoys
                                ? "border-white bg-eswas-teal text-white ring-4 ring-eswas-teal/25 shadow-[0_4px_0_0_#095960] hover:-translate-y-0.5"
                                : "border-white bg-eswas-plum text-white ring-4 ring-eswas-plum/25 shadow-[0_4px_0_0_#521d55] hover:-translate-y-0.5"),
                            isLocked &&
                              "border-white bg-muted text-muted-foreground shadow-sm"
                          )}
                        >
                          {isCompleted ? (
                            <Check className="h-6 w-6 stroke-[3]" />
                          ) : isCurrent ? (
                            <Play className="h-6 w-6 fill-current ml-0.5" />
                          ) : (
                            <Lock className="h-5 w-5" />
                          )}
                        </button>

                        {/* Interactive Story Card Next to Node */}
                        <button
                          type="button"
                          onClick={() => handleNodeClick(lesson)}
                          className={cn(
                            "flex-1 rounded-2xl border-2 p-3.5 sm:p-4 text-left transition-all flex items-center justify-between gap-3",
                            isCompleted &&
                              "border-secondary/30 bg-eswas-tealTint/40 hover:bg-eswas-tealTint/70",
                            isCurrent &&
                              (isBoys
                                ? "border-eswas-teal bg-white hover:bg-eswas-tealTint/25 shadow-soft"
                                : "border-eswas-plum bg-white hover:bg-eswas-lavender/35 shadow-soft"),
                            isLocked &&
                              "border-border/80 bg-muted/25 opacity-80 hover:opacity-100"
                          )}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="hidden sm:block shrink-0">
                              <LessonIllustration type={lesson.illustrationType} />
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {lesson.settingTag && (
                                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-foreground/80">
                                    {lesson.settingTag}
                                  </span>
                                )}
                                {isCurrent && (
                                  <Badge
                                    className={cn(
                                      "text-[10px] py-0 px-2",
                                      isBoys ? "bg-eswas-teal text-white" : ""
                                    )}
                                  >
                                    Start Here
                                  </Badge>
                                )}
                                {isCompleted && (
                                  <Badge variant="success" className="text-[10px] py-0 px-2">
                                    Completed
                                  </Badge>
                                )}
                              </div>
                              <p className="font-display text-sm sm:text-base font-bold text-foreground leading-snug">
                                {lesson.title}
                              </p>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {lesson.shortDescription}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground pt-0.5">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> {lesson.durationMinutes} min
                                </span>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1 font-semibold text-eswas-coral">
                                  <Sparkles className="h-3 w-3" />+{lesson.xpReward} XP
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Module Milestone Trophy Footer */}
                <div
                  className={cn(
                    "mt-5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs",
                    moduleDone
                      ? "border-secondary/35 bg-eswas-tealTint text-eswas-ink font-semibold"
                      : "border-dashed border-border bg-muted/30 text-muted-foreground"
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {moduleDone ? (
                      <Trophy className="h-4 w-4 text-eswas-coral shrink-0" />
                    ) : (
                      <Award className="h-4 w-4 shrink-0" />
                    )}
                    {moduleDone
                      ? `Celebration! You finished ${group.moduleTitle} and added 🍬 1 Candy + its Module Star!`
                      : `Complete all ${group.lessons.length} stories in this module to earn 🍬 1 Candy & its Module Star badge.`}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
