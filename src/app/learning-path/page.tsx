"use client";

import React from "react";
import { Sparkles, ShieldCheck } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LearningPathPreview } from "@/components/dashboard/LearningPathPreview";
import { AchievementsCard } from "@/components/dashboard/AchievementsCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LearningPathPage() {
  const { profile, isOnline } = useSafeSteps();
  const completed = profile.lessons.filter((l) => l.status === "completed").length;

  return (
    <div className="max-w-5xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Learning Path</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Complete each lesson, activity, and quiz to unlock the next step.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{isOnline ? "Offline Synced" : "Offline Active"}</Badge>
          <Badge variant="amber">
            <Sparkles className="h-3.5 w-3.5" />
            {completed}/{profile.lessons.length} Done
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8">
          <LearningPathPreview />
        </div>

        <div className="lg:col-span-4 space-y-6">
          <AchievementsCard />

          {profile.ageGroup !== "child" && (
            <Card>
              <CardHeader className="pb-2.5">
                <CardTitle className="text-base flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal-600" />
                  Private Reflections
                </CardTitle>
                <CardDescription>Saved only on your profile</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {profile.privateReflections.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Your lesson reflections will appear here privately.
                  </p>
                ) : (
                  profile.privateReflections.map((ref) => (
                    <div
                      key={ref.id}
                      className="rounded-xl bg-muted/40 p-3 text-xs space-y-1"
                    >
                      <p className="font-semibold">{ref.lessonTitle}</p>
                      <p className="text-muted-foreground">{ref.text}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
