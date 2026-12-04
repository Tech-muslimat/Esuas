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
      value: `${completedLessons}/${totalLessons}`,
      progress: Math.round((completedLessons / Math.max(1, totalLessons)) * 100),
      icon: BookCheck,
      iconBg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
      barColor: "bg-primary",
    },
    {
      label: "Total XP",
      value: `${profile.xpTotal}`,
      progress: Math.min(100, Math.round((profile.xpTotal / profile.xpToNextLevel) * 100)),
      icon: Sparkles,
      iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
      barColor: "bg-amber-400",
    },
    {
      label: "Learning Streak",
      value: `${profile.streakDays} days`,
      progress: Math.min(100, Math.round((profile.streakDays / 7) * 100)),
      icon: Flame,
      iconBg: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
      barColor: "bg-amber-500",
    },
    {
      label: "Overall Progress",
      value: `${overallProgress}%`,
      progress: overallProgress,
      icon: TrendingUp,
      iconBg: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300",
      barColor: "bg-secondary",
    },
  ];

  return (
    <section aria-label="Learning statistics" className="grid gap-3.5 grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
          >
            <Card className="h-full">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <Progress value={stat.progress} className="h-1.5" indicatorClassName={stat.barColor} />
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </section>
  );
}
