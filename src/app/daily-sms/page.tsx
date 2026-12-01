"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { SmsPreferencesPanel } from "@/components/interactive/SmsPreferencesPanel";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DailySmsPage() {
  const { profile } = useSafeSteps();
  const { dailySms, smsHistory } = profile;
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  return (
    <div className="max-w-4xl space-y-6 pb-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">Daily SMS Learning</h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Short, discreet daily messages designed for low-connectivity phones.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 items-start">
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">Today&apos;s Message</CardTitle>
                <Badge
                  variant={
                    dailySms.subscriptionStatus === "active"
                      ? "success"
                      : dailySms.subscriptionStatus === "paused"
                      ? "amber"
                      : "outline"
                  }
                >
                  {dailySms.deliveryStatus}
                </Badge>
              </div>
              <CardDescription>
                {dailySms.language} • {dailySms.deliveryTime}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="rounded-xl bg-muted/40 p-4 text-sm leading-relaxed">
                &ldquo;{dailySms.message}&rdquo;
              </p>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground">Recent Messages</p>
                {smsHistory.map((item) => (
                  <div key={item.day} className="rounded-xl border border-border/70 p-3 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span>{item.topic}</span>
                      <span className="text-muted-foreground">{item.day}</span>
                    </div>
                    <p className="text-muted-foreground mt-1">{item.excerpt}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {dailySms.smsQuiz && (
            <Card>
              <CardHeader className="pb-2.5">
                <CardTitle className="text-base">Quick SMS Check</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm font-medium">{dailySms.smsQuiz.question}</p>
                <div className="space-y-2">
                  {dailySms.smsQuiz.options.map((opt, idx) => {
                    const isPicked = selectedOpt === idx;
                    const isRight = idx === dailySms.smsQuiz?.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOpt(idx)}
                        className={`w-full rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm ${
                          selectedOpt === null
                            ? "border-border hover:bg-muted"
                            : isRight
                            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                            : isPicked
                            ? "border-destructive bg-destructive/10"
                            : "border-border opacity-70"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {selectedOpt !== null && (
                  <p className="inline-flex items-start gap-1.5 text-xs text-teal-700 dark:text-teal-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    {dailySms.smsQuiz.explanation}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <SmsPreferencesPanel />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
