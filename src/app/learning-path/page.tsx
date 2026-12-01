"use client";

import React from "react";
import { DownloadCloud, Lock, CheckCircle2, Sparkles } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LearningPathPreview } from "@/components/dashboard/LearningPathPreview";
import { AchievementsCard } from "@/components/dashboard/AchievementsCard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LearningPathPage() {
  const { profile, isOnline } = useSafeSteps();
  const completed = profile.lessons.filter((l) => l.status === "completed").length;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Interactive Learning Path
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Progress step-by-step. Complete each lesson&apos;s verification quiz to unlock the
            next module.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">
            <DownloadCloud className="h-3.5 w-3.5" />
            {isOnline ? "Offline Pack Synced" : "Running from Offline Pack"}
          </Badge>
          <Badge variant="amber">
            <Sparkles className="h-3.5 w-3.5" />
            {completed} / {profile.lessons.length} Completed
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Unlocked Modules</p>
              <p className="font-display text-lg font-bold">
                {profile.lessons.filter((l) => l.status !== "locked").length} of{" "}
                {profile.lessons.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Path XP Available</p>
              <p className="font-display text-lg font-bold">
                {profile.lessons.reduce((sum, l) => sum + l.xpReward, 0)} XP
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Quiz Requirement</p>
              <p className="font-display text-lg font-bold">100% Pass to Unlock</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8">
          <LearningPathPreview />
        </div>
        <div className="lg:col-span-4">
          <AchievementsCard />
        </div>
      </div>
    </div>
  );
}
