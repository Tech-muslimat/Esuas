"use client";

import React from "react";
import { Award, BookOpen, Flame, Lock, Shield, Sparkles, Users } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { BadgeItem } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function getBadgeIcon(name: BadgeItem["iconName"]) {
  switch (name) {
    case "sparkles":
      return Sparkles;
    case "shield":
      return Shield;
    case "book":
      return BookOpen;
    case "flame":
      return Flame;
    case "users":
      return Users;
    default:
      return Award;
  }
}

export function AchievementsCard() {
  const { profile } = useSafeSteps();
  const earnedCount = profile.badges.filter((b) => b.earned).length;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">Achievements</CardTitle>
          <Badge variant="amber">
            {earnedCount} / {profile.badges.length} Earned
          </Badge>
        </div>
        <CardDescription>
          Milestones earned as you complete lessons and streaks
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
        {profile.badges.map((badge) => {
          const Icon = getBadgeIcon(badge.iconName);
          return (
            <div
              key={badge.id}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-3 transition-colors",
                badge.earned
                  ? "border-amber-200/90 bg-amber-50/60 dark:border-amber-500/25 dark:bg-amber-500/10"
                  : "border-border/70 bg-muted/30 opacity-80"
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                  badge.earned
                    ? "bg-amber-400 text-slate-950 shadow-sm"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {badge.earned ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs sm:text-sm font-semibold text-foreground">
                    {badge.title}
                  </p>
                  <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-300 shrink-0">
                    +{badge.xpBonus} XP
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-1">
                  {badge.description}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
