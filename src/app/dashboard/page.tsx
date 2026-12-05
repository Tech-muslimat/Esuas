"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Zap, Briefcase, GraduationCap, HeartHandshake, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import {
  AdultOverview,
  ChildOverview,
  TeenOverview,
} from "@/components/dashboard/AgeExperiences";
import { Button } from "@/components/ui/button";

const AGE_META: Record<AgeGroup, { icon: React.ComponentType<{ className?: string }> }> = {
  child: { icon: Sparkles },
  teen: { icon: Zap },
  adult: { icon: Briefcase },
};

export default function DashboardOverviewPage() {
  const { ageGroup, adultTrack, setAgeGroup } = useSafeSteps();
  const tDash = useTranslations("dashboard");

  return (
    <div className="space-y-5 pb-8">
      {/* Clean Age Switcher Pill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {tDash("tailoredExperience")}:{" "}
          <strong className="text-foreground">
            {AGE_CONFIGS[ageGroup].label} ({AGE_CONFIGS[ageGroup].ageRange})
          </strong>
        </p>

        <div
          className="inline-flex rounded-2xl border border-border bg-card p-1 gap-1 shadow-sm"
          role="group"
          aria-label={tDash("switchAge")}
        >
          {(["child", "teen", "adult"] as AgeGroup[]).map((group) => {
            const cfg = AGE_CONFIGS[group];
            const Icon = AGE_META[group].icon;
            const active = ageGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setAgeGroup(group)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {cfg.label}
              </button>
            );
          })}
        </div>
      </div>

      {ageGroup === "adult" && adultTrack && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              {adultTrack === "campus-work" ? (
                <GraduationCap className="h-4 w-4" />
              ) : (
                <HeartHandshake className="h-4 w-4" />
              )}
            </span>
            <div>
              <p className="font-semibold text-foreground">
                {adultTrack === "campus-work"
                  ? "Selected Path: Campus and Work (18+ · unmarried)"
                  : "Selected Path: Home and Family (18+ · married)"}
              </p>
              <p className="text-muted-foreground">
                {adultTrack === "campus-work"
                  ? "Showing the 18+ Campus & Work curriculum covering university harassment, workplace pressure, housing, and safe migration."
                  : "Showing the 18+ Home & Family curriculum covering marriage equity, child protection, FGM/early marriage prevention, and survivor support."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {adultTrack === "home-family" && (
              <Button size="sm" variant="secondary" asChild>
                <Link href="/parent-educator">
                  Family Club Parent View <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
            <Button size="sm" variant="outline" asChild>
              <Link href="/rights-laws">Rights &amp; Laws</Link>
            </Button>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={ageGroup}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
        >
          {ageGroup === "child" && <ChildOverview />}
          {ageGroup === "teen" && <TeenOverview />}
          {ageGroup === "adult" && <AdultOverview />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
