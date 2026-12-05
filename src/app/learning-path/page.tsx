"use client";

import React from "react";
import Link from "next/link";
import { Flame, CheckCircle2, ArrowRight } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { CHILD_PATH_META } from "@/data/child-paths";
import { ChildLearningPath } from "@/types/dashboard";
import { LearningPathPreview } from "@/components/dashboard/LearningPathPreview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function LearningPathPage() {
  const {
    profile,
    ageGroup,
    activeChild,
    managedChildren,
    selectActiveChild,
    setChildLearningPath,
    chooseLegacyChildPath,
    parentEducator,
    familyMissions,
  } = useSafeSteps();
  const completed = profile.lessons.filter((l) => l.status === "completed").length;
  const unlockedMissions = familyMissions.filter((m) => m.unlocked).length;
  const activePathMeta =
    ageGroup === "child" && activeChild?.learningPath
      ? CHILD_PATH_META[activeChild.learningPath]
      : null;

  const handleChoosePath = (path: ChildLearningPath) => {
    if (activeChild) {
      setChildLearningPath(activeChild.id, path);
    } else {
      chooseLegacyChildPath(path);
    }
  };

  return (
    <div className="max-w-4xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {ageGroup === "child" && activeChild
              ? `${activeChild.nickname}'s Learning Path`
              : "Learning Path"}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {ageGroup === "child"
              ? "Shared safety foundations plus your selected storybook path. Complete each 3-question quiz to unlock the next module."
              : "Complete each story and 3-question quiz to unlock the next level and weekly mission."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {ageGroup === "child" && (
            <Badge variant="outline" className="bg-white">
              {activePathMeta
                ? `${activePathMeta.emoji} ${activePathMeta.title}`
                : "🌱 Shared Foundation"}
            </Badge>
          )}
          <Badge variant="amber">
            <Flame className="h-3.5 w-3.5" />
            {completed}/{profile.lessons.length} Levels Done
          </Badge>
        </div>
      </div>

      {ageGroup === "child" && managedChildren.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-white/90 px-4 py-2.5">
          <span className="text-xs font-semibold text-muted-foreground mr-1">
            Switch Child:
          </span>
          {managedChildren.map((child) => {
            const selected = activeChild?.id === child.id;
            const meta = child.learningPath ? CHILD_PATH_META[child.learningPath] : null;
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => selectActiveChild(child.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
                  selected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background text-foreground hover:border-primary/40"
                }`}
              >
                <span>{meta ? meta.emoji : "🌱"}</span>
                <span>{child.nickname}</span>
              </button>
            );
          })}
        </div>
      )}

      {ageGroup === "child" && !activeChild?.learningPath && (
        <Card className="border-primary/25 bg-[#f6e9f4]/50">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-foreground">
                Add Girls&apos; or Boys&apos; Learning Path modules for{" "}
                {activeChild?.nickname ?? profile.learnerFirstName}
              </p>
              <p className="text-muted-foreground">
                Shared safety lessons and saved stars stay safe either way.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleChoosePath("girls")}
              >
                {CHILD_PATH_META.girls.emoji} Girls&apos; Learning Path
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => handleChoosePath("boys")}
              >
                {CHILD_PATH_META.boys.emoji} Boys&apos; Learning Path
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8">
          <LearningPathPreview />
        </div>

        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Family Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shared Streak</span>
                <span className="font-semibold">{parentEducator.familyStreakWeeks} weeks</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Missions Unlocked</span>
                <span className="font-semibold">
                  {unlockedMissions} / {familyMissions.length}
                </span>
              </div>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link href="/parent-educator">
                  Open Parent View
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Level Badges</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {profile.badges.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-2 text-xs text-foreground"
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      b.earned ? "text-secondary" : "text-muted-foreground/40"
                    }`}
                  />
                  <span className={b.earned ? "font-medium" : "text-muted-foreground"}>
                    {b.title}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
