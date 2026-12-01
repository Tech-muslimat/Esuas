"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, UserCheck, LockKeyhole } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import { PasscodeGateModal } from "@/components/interactive/PasscodeGateModal";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { isLoggedOut, signInAsAgeGroup } = useSafeSteps();

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">Safe Steps</h1>
              <p className="text-sm font-medium text-teal-600 dark:text-teal-400">
                Learn. Prevent. Connect.
              </p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            You have safely signed out. Choose an isolated demo learner profile below to enter
            its age-tailored Safe Steps dashboard. Each profile stores its own separate progress and
            settings.
          </p>

          <div className="grid gap-3 sm:grid-cols-3 mb-6">
            {(["teen", "child", "adult"] as AgeGroup[]).map((group) => {
              const cfg = AGE_CONFIGS[group];
              const learnerName =
                group === "child"
                  ? "Maya (5–10)"
                  : group === "teen"
                  ? "Alex (11–17)"
                  : "Samira (18+)";
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => signInAsAgeGroup(group)}
                  className="group rounded-2xl border border-border bg-background p-4 text-left hover:border-primary hover:bg-primary/5 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {group === "child" ? (
                        <Sparkles className="h-4 w-4" />
                      ) : (
                        <UserCheck className="h-4 w-4" />
                      )}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {cfg.ageRange}
                    </span>
                  </div>
                  <p className="font-display font-semibold text-foreground group-hover:text-primary">
                    {learnerName}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{cfg.toneTag}</p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-4 py-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <LockKeyhole className="h-4 w-4 text-teal-600 shrink-0" />
              Privacy-first isolation: Age group workspaces never share personal learning data.
            </span>
            <Button size="sm" onClick={() => signInAsAgeGroup("teen")}>
              Continue as Alex
            </Button>
          </div>
        </motion.div>
        <PasscodeGateModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background text-foreground relative">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(79,70,229,0.06),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.05),transparent_45%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.08),transparent_45%)]"
        aria-hidden="true"
      />
      <Sidebar />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <TopNav />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
      <PasscodeGateModal />
    </div>
  );
}
