"use client";

import React from "react";
import { Lock } from "lucide-react";
import { getInitialProfileForAge } from "@/data";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";

export default function ParentEducatorPage() {
  const { parentEducator, updateParentEducator, ageGroup, profile } = useSafeSteps();

  const childOverview = ageGroup === "child" ? profile : getInitialProfileForAge("child");
  const childCompleted = childOverview.lessons.filter((l) => l.status === "completed").length;
  const childPct = Math.round(
    (childCompleted / Math.max(1, childOverview.lessons.length)) * 100
  );

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Parent &amp; Educator Area
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage child access, consent, and learning modules.
        </p>
      </div>

      <p className="inline-flex items-center gap-2 text-xs text-teal-700 dark:text-teal-300">
        <Lock className="h-3.5 w-3.5 shrink-0" />
        Private AI chats and personal reflections are never visible here.
      </p>

      <div className="grid gap-6 md:grid-cols-2 items-start">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Access &amp; Consent</CardTitle>
            <CardDescription>Updated {parentEducator.consentUpdatedDate}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <span className="text-sm font-medium">Child Access (5–10)</span>
              <Switch
                checked={parentEducator.childAccessEnabled}
                onCheckedChange={(checked) =>
                  updateParentEducator({ childAccessEnabled: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <span className="text-sm font-medium">Guardian Consent</span>
              <Switch
                checked={parentEducator.guardianConsentGranted}
                onCheckedChange={(checked) =>
                  updateParentEducator({
                    guardianConsentGranted: checked,
                    consentUpdatedDate: new Date().toISOString().slice(0, 10),
                  })
                }
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              {[10, 20, 30].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => updateParentEducator({ dailyScreenLimitMinutes: mins })}
                  className={`rounded-xl border py-2 text-xs font-semibold ${
                    parentEducator.dailyScreenLimitMinutes === mins
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  {mins}m/day
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Allowed Story Modules</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {(
              [
                { key: "bodyAutonomy", label: "Body Autonomy" },
                { key: "safeSecrets", label: "Safe Secrets vs. Surprises" },
                { key: "trustedHelpers", label: "Circle of Safe Helpers" },
                { key: "kindPlay", label: "Kind Words & Safe Play" },
              ] as const
            ).map((mod) => (
              <div
                key={mod.key}
                className="flex items-center justify-between rounded-xl border border-border p-2.5 px-3"
              >
                <span className="text-xs sm:text-sm font-medium">{mod.label}</span>
                <Switch
                  checked={parentEducator.allowedModules[mod.key]}
                  onCheckedChange={(checked) =>
                    updateParentEducator({
                      allowedModules: {
                        ...parentEducator.allowedModules,
                        [mod.key]: checked,
                      },
                    })
                  }
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2.5">
          <CardTitle className="text-base">
            Child Progress ({childOverview.learnerFirstName} • Ages 5–10)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {childCompleted} of {childOverview.lessons.length} stories completed
            </span>
            <span>{childPct}%</span>
          </div>
          <Progress value={childPct} />
        </CardContent>
      </Card>
    </div>
  );
}
