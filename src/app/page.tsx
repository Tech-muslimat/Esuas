"use client";

import React from "react";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { ContinueLearningCard } from "@/components/dashboard/ContinueLearningCard";
import { LearningPathPreview } from "@/components/dashboard/LearningPathPreview";
import { AiTutorCard } from "@/components/dashboard/AiTutorCard";
import { DailySmsCard } from "@/components/dashboard/DailySmsCard";
import { CommunityPreviewCard } from "@/components/dashboard/CommunityPreviewCard";
import { AchievementsCard } from "@/components/dashboard/AchievementsCard";
import { HelpSupportCard } from "@/components/dashboard/HelpSupportCard";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardOverviewPage() {
  const { ageGroup, setAgeGroup } = useSafeSteps();

  return (
    <div className="space-y-6 pb-8">
      {/* Subtle Age-Experience Switcher Bar for easy demo switching while preserving strict data isolation */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card px-4 py-2.5 shadow-sm">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Shield className="h-4 w-4 text-teal-600 shrink-0" />
          <span>
            Active experience:{" "}
            <strong className="text-foreground">
              {AGE_CONFIGS[ageGroup].label} ({AGE_CONFIGS[ageGroup].ageRange})
            </strong>
            <span className="hidden sm:inline">
              {" "}
              — isolated curriculum, tone &amp; private storage
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Switch age dashboard">
          {(["child", "teen", "adult"] as AgeGroup[]).map((group) => {
            const cfg = AGE_CONFIGS[group];
            const active = ageGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setAgeGroup(group)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {cfg.label} ({cfg.ageRange.replace(" yrs", "")})
              </button>
            );
          })}
        </div>
      </div>

      {/* Welcome Hero */}
      <WelcomeBanner />

      {/* 4 Key Progress Statistics */}
      <StatsGrid />

      {/* Main 12-Column Responsive Dashboard Grid */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Primary Learning Column (7 cols on lg, 8 on xl) */}
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
          <ContinueLearningCard />
          <AiTutorCard />
          <LearningPathPreview compact />
        </div>

        {/* Secondary Engagement & Safety Column (5 cols on lg, 4 on xl) */}
        <div className="space-y-6 lg:col-span-5 xl:col-span-4">
          <DailySmsCard />
          <CommunityPreviewCard />
          <AchievementsCard />
          <HelpSupportCard />
        </div>
      </div>
    </div>
  );
}
