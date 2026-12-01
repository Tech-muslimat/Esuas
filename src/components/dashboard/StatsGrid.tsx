"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookCheck, Flame, Sparkles, TrendingUp } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function StatsGrid() {
  const { profile } = useSafeSteps();

  const totalLessons = profile.lessons.length;
  const completedLessons = profile.lessons.filter((l) => l.status === "completed").length;
  const overallProgress = totalLessons
    ? Math.round(
        profile.lessons.reduce((acc, l) => acc + l.progressPercent, 0) / totalLessons
      )
    : 0;

  const stats = [
    {
      label: "Lessons Completed",
      value: `${completedLessons} / ${totalLessons}`,
      subtext: `${totalLessons - completedLessons} remaining in path`,
      progress: Math.round((completedLessons / Math.max(1, totalLessons)) * 100),
      icon: BookCheck,
      iconBg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
      barColor: "bg-primary",
    },
    {
      label: "Total XP Earned",
      value: `${profile.xpTotal} XP`,
      subtext: `${Math.max(0, profile.xpToNextLevel - profile.xpTotal)} XP to Level ${
        profile.level + 1
      }`,
      progress: Math.min(100, Math.round((profile.xpTotal / profile.xpToNextLevel) * 100)),
      icon: Sparkles,
      iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
      barColor: "bg-amber-400",
    },
    {
      label: "Current Learning Streak",
      value: `${profile.streakDays} Days`,
      subtext:
        profile.streakDays >= 7
          ? "Seven-Day Learner milestone unlocked!"
          : `${7 - profile.streakDays} day(s) to 7-day badge`,
      progress: Math.min(100, Math.round((profile.streakDays / 7) * 100)),
      icon: Flame,
      iconBg: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
      barColor: "bg-amber-500",
    },
    {
      label: "Learning Progress",
      value: `${overallProgress}%`,
      subtext: "Across active curriculum",
      progress: overallProgress,
      icon: TrendingUp,
      iconBg: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300",
      barColor: "bg-secondary",
    },
  ];

  return (
    <section aria-label="Learning statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <Card className="h-full hover:shadow-card transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
                    <p className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-4 space-y-1.5">
                  <Progress value={stat.progress} className="h-2" indicatorClassName={stat.barColor} />
                  <p className="text-[11px] text-muted-foreground">{stat.subtext}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </section>
  );
}
