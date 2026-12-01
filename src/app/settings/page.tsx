"use client";

import React from "react";
import { Moon, Sun, Wifi, WifiOff, RotateCcw, Shield, UserCheck } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const {
    ageGroup,
    setAgeGroup,
    profile,
    isDark,
    toggleTheme,
    isOnline,
    toggleOnlineMode,
    resetCurrentAgeDemoData,
  } = useSafeSteps();

  return (
    <div className="space-y-6 pb-8 max-w-3xl">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">Settings &amp; Privacy</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Configure appearance, offline-first mode, and isolated age-group profiles.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-primary" />
            Active Age Profile ({profile.displayName})
          </CardTitle>
          <CardDescription>
            Each age group maintains strict separation of learning data, tutor history, and
            community threads.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {(["child", "teen", "adult"] as AgeGroup[]).map((group) => {
            const cfg = AGE_CONFIGS[group];
            const active = ageGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setAgeGroup(group)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                    : "border-border hover:bg-muted"
                }`}
              >
                <p className="font-display font-semibold text-sm">{cfg.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{cfg.ageRange}</p>
                <p className="text-[11px] text-primary mt-2 font-medium">{cfg.toneTag}</p>
              </button>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Appearance &amp; Offline Mode</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-amber-500" />}
              <div>
                <p className="text-sm font-semibold">Dark Mode</p>
                <p className="text-xs text-muted-foreground">
                  Deep navy and charcoal theme for low-light comfort
                </p>
              </div>
            </div>
            <Switch checked={isDark} onCheckedChange={toggleTheme} />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              {isOnline ? (
                <Wifi className="h-5 w-5 text-teal-600" />
              ) : (
                <WifiOff className="h-5 w-5 text-amber-500" />
              )}
              <div>
                <p className="text-sm font-semibold">Simulated Offline-First Mode</p>
                <p className="text-xs text-muted-foreground">
                  Test cached lessons and offline RAG companion responses
                </p>
              </div>
            </div>
            <Switch checked={!isOnline} onCheckedChange={toggleOnlineMode} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="h-4 w-4 text-teal-600" />
            Demo Session Storage
          </CardTitle>
          <CardDescription>
            Reset only the active age group&apos;s demo progress without affecting other age
            groups.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onClick={resetCurrentAgeDemoData}>
            <RotateCcw className="h-4 w-4" />
            Reset {AGE_CONFIGS[ageGroup].label} Demo Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
