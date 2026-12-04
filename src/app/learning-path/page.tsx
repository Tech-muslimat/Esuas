"use client";

import React from "react";
import Link from "next/link";
import { Flame, CheckCircle2, ArrowRight } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LearningPathPreview } from "@/components/dashboard/LearningPathPreview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function LearningPathPage() {
  const { profile, parentEducator, familyMissions } = useSafeSteps();
  const completed = profile.lessons.filter((l) => l.status === "completed").length;
  const unlockedMissions = familyMissions.filter((m) => m.unlocked).length;

  return (
    <div className="max-w-4xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Learning Path</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Complete each story and 3-question quiz to unlock the next level and weekly mission.
          </p>
        </div>
        <Badge variant="amber">
          <Flame className="h-3.5 w-3.5" />
          {completed}/{profile.lessons.length} Levels Done
        </Badge>
      </div>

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
                      b.earned ? "text-teal-600" : "text-muted-foreground/40"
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
