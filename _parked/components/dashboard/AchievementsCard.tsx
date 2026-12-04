"use client";

import React from "react";
import { Award, BookOpen, Flame, Lock, Shield, Sparkles, Users } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { BadgeItem } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      <CardHeader className="pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">Achievements</CardTitle>
          <Badge variant="amber">
            {earnedCount} / {profile.badges.length}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-2">
        {profile.badges.map((badge) => {
          const Icon = getBadgeIcon(badge.iconName);
          return (
            <div
              key={badge.id}
              title={badge.description}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium",
                badge.earned
                  ? "border-amber-200 bg-amber-50/70 text-foreground dark:border-amber-500/30 dark:bg-amber-500/15"
                  : "border-border/70 bg-muted/30 text-muted-foreground"
              )}
            >
              {badge.earned ? (
                <Icon className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              ) : (
                <Lock className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{badge.title}</span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
