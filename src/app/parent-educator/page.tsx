"use client";

import React, { useState } from "react";
import { Lock, KeyRound, CheckCircle2 } from "lucide-react";
import { getInitialProfileForAge } from "@/data";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ParentEducatorPage() {
  const { parentEducator, updateParentEducator, ageGroup, profile } = useSafeSteps();
  const [passcodes, setPasscodes] = useState<Record<AgeGroup, string>>(
    parentEducator.agePasscodes
  );
  const [passcodeSaved, setPasscodeSaved] = useState(false);

  const childOverview = ageGroup === "child" ? profile : getInitialProfileForAge("child");
  const childCompleted = childOverview.lessons.filter((l) => l.status === "completed").length;
  const childPct = Math.round(
    (childCompleted / Math.max(1, childOverview.lessons.length)) * 100
  );

  const handleSavePasscodes = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: Record<AgeGroup, string> = {
      child: passcodes.child.trim(),
      teen: passcodes.teen.trim(),
      adult: passcodes.adult.trim(),
    };
    if (cleaned.child.length < 4 || cleaned.teen.length < 4 || cleaned.adult.length < 4) return;
    updateParentEducator({
      agePasscodes: cleaned,
      guardianPasscode: cleaned.adult,
    });
    setPasscodeSaved(true);
    setTimeout(() => setPasscodeSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Parent &amp; Educator Area
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage child access, consent, per-age entry passcodes, and learning modules.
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

      {/* Per-Age-Group Entry Passcodes */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary" />
            Age-Group Entry Passcodes
          </CardTitle>
          <CardDescription>
            Required before entering Children, Teenagers, or Adults (minimum 4 characters each).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSavePasscodes} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {(["child", "teen", "adult"] as AgeGroup[]).map((group) => (
                <div key={group} className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">
                    {AGE_CONFIGS[group].label} ({AGE_CONFIGS[group].ageRange})
                  </label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    minLength={4}
                    value={passcodes[group]}
                    onChange={(e) =>
                      setPasscodes((prev) => ({ ...prev, [group]: e.target.value }))
                    }
                    placeholder="4+ chars"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Button
                type="submit"
                size="sm"
                disabled={
                  passcodes.child.trim().length < 4 ||
                  passcodes.teen.trim().length < 4 ||
                  passcodes.adult.trim().length < 4
                }
              >
                Save Passcodes
              </Button>
              {passcodeSaved && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                </span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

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
