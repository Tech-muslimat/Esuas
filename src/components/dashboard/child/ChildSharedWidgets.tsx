"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Check,
  Clock,
  Hand,
  Info,
  Lock,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CHILD_PATH_META } from "@/data/child-paths";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";
import {
  AgeGroupProfile,
  ChildLearningPath,
  LessonItem,
  ManagedChildProfile,
} from "@/types/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  AnimatedAiCompanion,
  LessonIllustration,
} from "@/components/dashboard/Illustrations";

export const SAFE_HELPERS = [
  { label: "Parent", tip: "You can always tell Mom or Dad if anything feels scary." },
  { label: "Grandparent", tip: "Grandparents love keeping you safe and listening." },
  { label: "Teacher", tip: "Teachers at school are safe grown-ups who help." },
  { label: "Aunt / Uncle", tip: "Trusted family members help when you speak up." },
  { label: "Safe Adult", tip: "Keep telling safe adults until someone listens!" },
];

export function findPreviousLessonTitle(
  allLessons: LessonItem[],
  lessonId: string
): string | undefined {
  const idx = allLessons.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return allLessons[idx - 1]?.title;
}

export function ChildProfileSwitcherBar({
  managedChildren,
  activeChildId,
  onSelectChild,
}: {
  managedChildren: ManagedChildProfile[];
  activeChildId: string | null;
  onSelectChild: (childId: string) => void;
}) {
  if (managedChildren.length <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-eswas-border bg-white/95 px-4 py-3 shadow-soft">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        <Users className="h-4 w-4 text-eswas-plum" />
        <span>Little Learners Profiles:</span>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Switch child profile">
        {managedChildren.map((child) => {
          const isSelected = activeChildId === child.id;
          const meta = child.learningPath ? CHILD_PATH_META[child.learningPath] : null;
          const isBoys = child.learningPath === "boys";
          return (
            <button
              key={child.id}
              type="button"
              onClick={() => onSelectChild(child.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition min-h-[38px]",
                isSelected
                  ? isBoys
                    ? "border-eswas-teal bg-eswas-tealTint text-eswas-teal shadow-soft"
                    : "border-eswas-plum bg-eswas-lavender text-eswas-plum shadow-soft"
                  : "border-eswas-border bg-background text-foreground hover:border-eswas-plum/40"
              )}
            >
              <span>{meta ? meta.emoji : "🌱"}</span>
              <span>{child.nickname}</span>
              <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                {meta ? meta.badgeLabel : "Foundation"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LegacyPathChooserBanner({
  childName,
  onChoosePath,
}: {
  childName: string;
  onChoosePath: (path: ChildLearningPath) => void;
}) {
  return (
    <Card className="rounded-3xl border-2 border-eswas-plum/25 bg-gradient-to-r from-[#f6e9f4]/75 via-white to-[#e0f3f4]/75 shadow-soft">
      <CardContent className="p-5 space-y-3">
        <div>
          <Badge className="mb-1.5 bg-eswas-plum/10 text-eswas-plum border border-eswas-plum/20">
            Learning Path Setup
          </Badge>
          <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
            Choose a Learning Path for {childName}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            All shared body-safety stories and saved stars stay unlocked. Pick a tailored
            experience below whenever you are ready.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {(["girls", "boys"] as ChildLearningPath[]).map((pathKey) => {
            const meta = CHILD_PATH_META[pathKey];
            const isGirls = pathKey === "girls";
            return (
              <button
                key={pathKey}
                type="button"
                onClick={() => onChoosePath(pathKey)}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-3.5 text-left transition hover:shadow-soft bg-white",
                  isGirls
                    ? "border-eswas-plum/30 hover:border-eswas-plum"
                    : "border-eswas-teal/30 hover:border-eswas-teal"
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl",
                    isGirls ? "bg-[#f1dff0]" : "bg-[#d5eff1]"
                  )}
                  aria-hidden="true"
                >
                  {meta.emoji}
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-sm font-bold",
                      isGirls ? "text-eswas-plum" : "text-eswas-teal"
                    )}
                  >
                    {meta.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground leading-snug">
                    {meta.shortDescription}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export function PathModuleCard({
  lesson,
  previousLessonTitle,
  themeVariant = "shared",
  onSelect,
  onLockedNotice,
}: {
  lesson: LessonItem;
  previousLessonTitle?: string;
  themeVariant?: "girls" | "boys" | "shared";
  onSelect: (lesson: LessonItem) => void;
  onLockedNotice?: (message: string) => void;
}) {
  const isCompleted = lesson.status === "completed";
  const isCurrent = lesson.status === "current";
  const isLocked = lesson.status === "locked";

  const handleClick = () => {
    if (isLocked) {
      const unlockHint = previousLessonTitle
        ? `Pass "${previousLessonTitle}"'s 3-question quiz first to unlock "${lesson.title}".`
        : `Complete the previous story's quiz to unlock "${lesson.title}".`;
      onLockedNotice?.(unlockHint);
      return;
    }
    onSelect(lesson);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "group w-full rounded-3xl border-2 p-4 text-left transition-all flex flex-col justify-between gap-3",
        isCompleted &&
          "border-secondary/35 bg-eswas-tealTint/45 hover:bg-eswas-tealTint/70",
        isCurrent &&
          (themeVariant === "boys"
            ? "border-eswas-teal bg-white hover:bg-eswas-tealTint/30 shadow-soft"
            : "border-eswas-plum bg-white hover:bg-eswas-lavender/45 shadow-soft"),
        isLocked && "border-border bg-muted/25 opacity-80 hover:opacity-100"
      )}
    >
      <div className="flex items-start gap-3.5 w-full">
        <LessonIllustration type={lesson.illustrationType} />

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {lesson.moduleTag}
            </span>
            {isCompleted && (
              <Badge variant="success" className="text-[10px] py-0 px-2">
                <Check className="h-3 w-3" /> Done
              </Badge>
            )}
            {isCurrent && (
              <Badge
                className={cn(
                  "text-[10px] py-0 px-2",
                  themeVariant === "boys" ? "bg-eswas-teal text-white" : ""
                )}
              >
                Ready to Play
              </Badge>
            )}
            {isLocked && (
              <Badge variant="outline" className="text-[10px] py-0 px-2">
                <Lock className="h-2.5 w-2.5" /> Locked
              </Badge>
            )}
          </div>

          <h4 className="font-display text-sm sm:text-base font-bold text-foreground leading-snug">
            {lesson.title}
          </h4>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {lesson.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/50 w-full text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} min
          </span>
          <span>•</span>
          <span className="font-medium text-foreground">
            {isCompleted
              ? "100% done"
              : isCurrent
              ? `${lesson.progressPercent}% started`
              : "Quiz-locked"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isCompleted ? "success" : isCurrent ? "amber" : "outline"}>
            <Sparkles className="h-3 w-3" />+{lesson.xpReward} XP
          </Badge>
          {!isLocked && (
            <span
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full text-white transition-transform group-hover:scale-105",
                isCompleted
                  ? "bg-secondary"
                  : themeVariant === "boys"
                  ? "bg-eswas-teal"
                  : "bg-eswas-plum"
              )}
              aria-hidden="true"
            >
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function SharedFoundationSection({
  sharedLessons,
  allLessons,
  onSelectLesson,
  accentColor = "plum",
}: {
  sharedLessons: LessonItem[];
  allLessons: LessonItem[];
  onSelectLesson: (lesson: LessonItem) => void;
  accentColor?: "plum" | "teal";
}) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const completedCount = sharedLessons.filter((l) => l.status === "completed").length;

  return (
    <Card className="rounded-3xl border-2 border-border bg-white shadow-soft">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-eswas-coral">
              <ShieldCheck className="h-4 w-4" />
              Core Safety For All Children
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mt-0.5">
              Shared Safety Foundation — For Every Child
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Body autonomy, happy surprises vs. unsafe secrets, kindness, and spotting unsafe
              moments.
            </p>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "font-bold",
              accentColor === "teal"
                ? "border-eswas-teal/30 bg-eswas-tealTint/60 text-eswas-teal"
                : "border-eswas-plum/30 bg-eswas-lavender/60 text-eswas-plum"
            )}
          >
            {completedCount}/{sharedLessons.length} Core Done
          </Badge>
        </div>

        {lockedNotice && (
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-eswas-coral/35 bg-eswas-coralTint px-3.5 py-2.5 text-xs text-[#9b311b]">
            <span className="inline-flex items-center gap-1.5 font-medium">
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

        <div className="grid gap-3.5 md:grid-cols-2">
          {sharedLessons.map((lesson) => (
            <PathModuleCard
              key={lesson.id}
              lesson={lesson}
              previousLessonTitle={findPreviousLessonTitle(allLessons, lesson.id)}
              themeVariant="shared"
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
  );
}

export function ChildSafeHelpersCard({
  accent = "coral",
}: {
  accent?: "coral" | "teal";
}) {
  const [selectedHelper, setSelectedHelper] = useState<number>(0);

  return (
    <Card
      className={cn(
        "rounded-3xl border-2 shadow-soft",
        accent === "teal" ? "border-eswas-teal/35" : "border-eswas-coral/35"
      )}
    >
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Hand
              className={cn(
                "h-4 w-4",
                accent === "teal" ? "text-eswas-teal" : "text-eswas-coral"
              )}
            />
            My 5 Safe Helpers
          </h3>
          <span className="text-[11px] text-muted-foreground">Tap each finger</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAFE_HELPERS.map((helper, idx) => (
            <button
              key={helper.label}
              type="button"
              onClick={() => {
                setSelectedHelper(idx);
                speakText(`${helper.label}. ${helper.tip}`);
              }}
              className={cn(
                "rounded-2xl px-3 py-1.5 text-xs font-bold transition-all min-h-[36px]",
                selectedHelper === idx
                  ? accent === "teal"
                    ? "bg-eswas-teal text-white shadow-sm scale-105"
                    : "bg-primary text-primary-foreground shadow-sm scale-105"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {idx + 1}. {helper.label}
            </button>
          ))}
        </div>

        <p
          className={cn(
            "rounded-2xl p-3 text-xs text-foreground leading-relaxed",
            accent === "teal" ? "bg-eswas-tealTint/70" : "bg-eswas-coralTint/70"
          )}
        >
          {SAFE_HELPERS[selectedHelper]?.tip}
        </p>
      </CardContent>
    </Card>
  );
}

export function ChildLumiCompanionCard({
  mascotName,
  description,
  starterPrompt,
  variant = "girls",
}: {
  mascotName: string;
  description: string;
  starterPrompt?: string;
  variant?: "girls" | "boys" | "shared";
}) {
  return (
    <Card
      className={cn(
        "rounded-3xl border-2 shadow-card",
        variant === "boys" ? "border-eswas-teal/35" : "border-eswas-plum/25"
      )}
    >
      <CardContent className="p-5 flex items-center gap-4">
        <AnimatedAiCompanion ageGroup="child" />
        <div className="space-y-2 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
            Friendly Guide
          </p>
          <h3 className="font-display text-lg font-bold">Ask {mascotName}</h3>
          <p className="text-xs text-muted-foreground leading-snug">{description}</p>
          {starterPrompt && (
            <p className="rounded-xl bg-muted/60 px-2.5 py-1.5 text-[11px] font-medium text-foreground/90">
              Try asking: &ldquo;{starterPrompt}&rdquo;
            </p>
          )}
          <Button
            size="sm"
            variant={variant === "boys" ? "secondary" : "default"}
            className="rounded-xl"
            asChild
          >
            <Link href="/ai-tutor">
              <MessageCircle className="h-4 w-4" />
              Chat with {mascotName}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function ChildProgressSummaryCard({
  profile,
  pathLabel,
  pathLessonsCount,
  pathCompletedCount,
  sharedLessonsCount,
  sharedCompletedCount,
}: {
  profile: AgeGroupProfile;
  pathLabel?: string;
  pathLessonsCount?: number;
  pathCompletedCount?: number;
  sharedLessonsCount: number;
  sharedCompletedCount: number;
}) {
  const totalCompleted = profile.lessons.filter((l) => l.status === "completed").length;
  const totalCount = Math.max(1, profile.lessons.length);
  const overallPct = Math.round((totalCompleted / totalCount) * 100);

  return (
    <Card className="rounded-3xl shadow-soft">
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Award className="h-4 w-4 text-eswas-coral" />
            My Learning Progress
          </h3>
          <span className="text-xs font-bold text-primary">{profile.xpTotal} Stars</span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {totalCompleted} of {totalCount} stories done
            </span>
            <span className="font-bold text-foreground">{overallPct}%</span>
          </div>
          <Progress value={overallPct} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-2xl bg-muted/60 p-2.5">
            <p className="text-[10px] font-bold uppercase text-muted-foreground">
              Shared Safety
            </p>
            <p className="font-display text-sm font-bold text-foreground mt-0.5">
              {sharedCompletedCount}/{sharedLessonsCount} done
            </p>
          </div>
          {pathLabel && pathLessonsCount !== undefined && pathCompletedCount !== undefined ? (
            <div className="rounded-2xl bg-muted/60 p-2.5">
              <p className="text-[10px] font-bold uppercase text-muted-foreground truncate">
                {pathLabel}
              </p>
              <p className="font-display text-sm font-bold text-foreground mt-0.5">
                {pathCompletedCount}/{pathLessonsCount} done
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-muted/60 p-2.5">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Streak</p>
              <p className="font-display text-sm font-bold text-foreground mt-0.5">
                {profile.streakDays} days
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1 border-t border-border/60">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground">My Star Stickers</span>
            <span className="text-muted-foreground">
              {profile.badges.filter((b) => b.earned).length}/{profile.badges.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {profile.badges.map((b) => (
              <span
                key={b.id}
                className={cn(
                  "rounded-2xl px-2.5 py-1 text-[11px] font-semibold border",
                  b.earned
                    ? "border-eswas-coral/35 bg-eswas-coralTint text-[#9b311b]"
                    : "border-border bg-muted/40 text-muted-foreground"
                )}
              >
                {b.earned ? "★ " : ""}
                {b.title}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
