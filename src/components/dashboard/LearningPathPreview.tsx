"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Lock, Play, Sparkles, ChevronRight, Info, Clock } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { CHILD_PATH_META } from "@/data/child-paths";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LessonItem } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LearningPathPreview({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const { profile, ageGroup, activeChild } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const lessons = React.useMemo(() => {
    if (!compact) return profile.lessons;
    if (ageGroup !== "child") {
      const current = profile.lessons.filter((l) => l.status === "current");
      const others = profile.lessons.filter((l) => l.status !== "current");
      return [...current.slice(0, 3), ...others].slice(0, 4);
    }

    const shared = profile.lessons.filter(
      (l) => !l.learningPathScope || l.learningPathScope === "shared"
    );
    const pathSpecific = profile.lessons.filter(
      (l) => l.learningPathScope === "girls" || l.learningPathScope === "boys"
    );

    if (pathSpecific.length === 0) {
      return shared.slice(0, 4);
    }

    const pickedShared = [
      ...shared.filter((l) => l.status === "current").slice(0, 1),
      ...shared.filter((l) => l.status !== "current"),
    ].slice(0, 2);

    const pickedPath = [
      ...pathSpecific.filter((l) => l.status === "current"),
      ...pathSpecific.filter((l) => l.status !== "current"),
    ].slice(0, 2);

    return [...pickedShared, ...pickedPath];
  }, [compact, ageGroup, profile.lessons]);

  const completedCount = profile.lessons.filter((l) => l.status === "completed").length;
  const activePathMeta =
    ageGroup === "child" && activeChild?.learningPath
      ? CHILD_PATH_META[activeChild.learningPath]
      : null;

  const handleLessonClick = (lesson: LessonItem) => {
    if (lesson.status === "locked") {
      const scopeList =
        ageGroup === "child"
          ? profile.lessons.filter(
              (l) => (l.learningPathScope ?? "shared") === (lesson.learningPathScope ?? "shared")
            )
          : ageGroup === "adult"
          ? profile.lessons.filter(
              (l) => (l.adultTrackScope ?? "shared") === (lesson.adultTrackScope ?? "shared")
            )
          : ["teen-1", "teen-2", "teen-3", "teen-4", "teen-5"].includes(lesson.id)
          ? profile.lessons.filter((l) =>
              ["teen-1", "teen-2", "teen-3", "teen-4", "teen-5"].includes(l.id)
            )
          : profile.lessons.filter((l) => l.moduleId === lesson.moduleId);
      const idx = scopeList.findIndex((l) => l.id === lesson.id);
      const prevLesson = idx > 0 ? scopeList[idx - 1] : null;
      setLockedNotice(
        prevLesson
          ? `Complete "${prevLesson.title}"'s quiz to unlock "${lesson.title}".`
          : `Complete the previous lesson's quiz to unlock "${lesson.title}".`
      );
      return;
    }
    setLockedNotice(null);
    router.push(`/lessons/${lesson.id}`);
  };

  const renderTimelineList = (sectionLessons: LessonItem[]) => (
    <div className="relative pl-6 sm:pl-7 space-y-4">
      <div
        className="absolute left-[19px] sm:left-[23px] top-5 bottom-5 w-0.5 bg-border"
        aria-hidden="true"
      />

      {sectionLessons.map((lesson, idx) => {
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
                  "border-secondary/30 bg-eswas-tealTint/50 hover:bg-eswas-tealTint dark:border-secondary/30 dark:bg-secondary/15",
                isCurrent &&
                  "border-primary bg-primary/5 hover:bg-primary/10",
                isLocked &&
                  "border-border/70 bg-muted/25 opacity-75 hover:opacity-95"
              )}
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {lesson.moduleTag}
                  </span>
                  {lesson.learningPathScope && (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        lesson.learningPathScope === "girls"
                          ? "bg-[#f1dff0] text-[#7a2e7e]"
                          : lesson.learningPathScope === "boys"
                          ? "bg-[#d5eff1] text-[#0e7c86]"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {lesson.learningPathScope === "girls"
                        ? "Girls' Path"
                        : lesson.learningPathScope === "boys"
                        ? "Boys' Path"
                        : "Shared Core"}
                    </span>
                  )}
                  {isCurrent && (
                    <Badge className="text-[10px] py-0 px-2">Active</Badge>
                  )}
                </div>
                <p className="font-display text-sm sm:text-base font-semibold text-foreground truncate">
                  {lesson.moduleTitle && lesson.moduleTitle !== lesson.title
                    ? `${lesson.moduleTitle} — ${lesson.title}`
                    : lesson.title}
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
  );

  const groupedNonChildModules = React.useMemo(() => {
    if (compact || ageGroup === "child") return [];
    const groups: { moduleId: string; moduleTitle: string; lessons: LessonItem[] }[] = [];
    const indexById = new Map<string, number>();
    lessons.forEach((l) => {
      const idx = indexById.get(l.moduleId);
      if (idx !== undefined) {
        groups[idx].lessons.push(l);
      } else {
        indexById.set(l.moduleId, groups.length);
        groups.push({
          moduleId: l.moduleId,
          moduleTitle: l.moduleTitle,
          lessons: [l],
        });
      }
    });
    return groups;
  }, [ageGroup, compact, lessons]);
  const sharedGroupLessons =
    ageGroup === "child" && !compact
      ? lessons.filter((l) => !l.learningPathScope || l.learningPathScope === "shared")
      : [];
  const pathGroupLessons =
    ageGroup === "child" && !compact
      ? lessons.filter(
          (l) => l.learningPathScope === "girls" || l.learningPathScope === "boys"
        )
      : [];

  return (
    <>
      <Card
        className={cn(
          "overflow-hidden border-border shadow-card",
          ageGroup === "child" && "rounded-3xl border-2 border-primary/25 dark:border-primary/30",
          ageGroup === "adult" && "rounded-xl"
        )}
      >
        <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/50 bg-muted/20 pb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
              {ageGroup === "child"
                ? activePathMeta
                  ? `${activePathMeta.emoji} ${activePathMeta.title}`
                  : "Shared Safety Foundation"
                : ageGroup === "adult"
                ? "Structured Curriculum"
                : "GBV Prevention Path"}
            </p>
            <CardTitle className="text-lg mt-0.5">
              {ageGroup === "child" && activeChild
                ? `${activeChild.nickname}'s ${activePathMeta ? activePathMeta.badgeLabel : "Story"} Path`
                : cfg.pathTitle}
            </CardTitle>
            <CardDescription className="text-xs mt-0.5">
              {completedCount} of {profile.lessons.length} milestones completed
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
            <div className="flex items-center justify-between gap-2 rounded-xl border border-eswas-coral/35 bg-eswas-coralTint px-3.5 py-2.5 text-xs text-[#9b311b] dark:border-accent/35 dark:bg-accent/15 dark:text-[#ffb4a2]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Info className="h-4 w-4 shrink-0" />
                {lockedNotice}
              </span>
              <button type="button" onClick={() => setLockedNotice(null)} className="underline">
                Dismiss
              </button>
            </div>
          )}

          {ageGroup === "child" && !compact && sharedGroupLessons.length > 0 ? (
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                  <h4 className="font-display text-sm font-bold text-foreground">
                    🌱 Shared Safety Foundation
                  </h4>
                  <span className="text-xs text-muted-foreground">
                    {sharedGroupLessons.filter((l) => l.status === "completed").length}/
                    {sharedGroupLessons.length} done
                  </span>
                </div>
                {renderTimelineList(sharedGroupLessons)}
              </div>

              {pathGroupLessons.length > 0 && activePathMeta && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                    <h4 className="font-display text-sm font-bold text-foreground">
                      {activePathMeta.emoji} {activePathMeta.title}
                    </h4>
                    <span className="text-xs text-muted-foreground">
                      {pathGroupLessons.filter((l) => l.status === "completed").length}/
                      {pathGroupLessons.length} done
                    </span>
                  </div>
                  {renderTimelineList(pathGroupLessons)}
                </div>
              )}
            </div>
          ) : !compact && groupedNonChildModules.length > 0 ? (
            <div className="space-y-6">
              {groupedNonChildModules.map((mod) => (
                <div key={mod.moduleId} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
                    <h4 className="font-display text-sm font-bold text-foreground">
                      {mod.moduleTitle}
                    </h4>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {mod.lessons.filter((l) => l.status === "completed").length}/
                      {mod.lessons.length} done
                    </span>
                  </div>
                  {renderTimelineList(mod.lessons)}
                </div>
              ))}
            </div>
          ) : (
            renderTimelineList(lessons)
          )}
        </CardContent>
      </Card>
    </>
  );
}
