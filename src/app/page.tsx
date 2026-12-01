"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Zap, Briefcase } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import {
  AdultOverview,
  ChildOverview,
  TeenOverview,
} from "@/components/dashboard/AgeExperiences";

const AGE_META: Record<AgeGroup, { icon: React.ComponentType<{ className?: string }> }> = {
  child: { icon: Sparkles },
  teen: { icon: Zap },
  adult: { icon: Briefcase },
};

export default function DashboardOverviewPage() {
  const { ageGroup, setAgeGroup } = useSafeSteps();

  return (
    <div className="space-y-5 pb-8">
      {/* Clean Age Switcher Pill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Tailored experience:{" "}
          <strong className="text-foreground">
            {AGE_CONFIGS[ageGroup].label} ({AGE_CONFIGS[ageGroup].ageRange})
          </strong>
        </p>

        <div
          className="inline-flex rounded-2xl border border-border bg-card p-1 gap-1 shadow-sm"
          role="group"
          aria-label="Switch age group experience"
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
