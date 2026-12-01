"use client";

import React from "react";
import { CheckCircle2, Globe, MessageSquareText, Clock, Info } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { DailySmsMessage } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const LANGUAGES: DailySmsMessage["language"][] = [
  "English",
  "Amharic",
  "Afaan Oromo",
  "Tigrigna",
];

export default function DailySmsPage() {
  const { profile, updateSmsPreferences } = useSafeSteps();
  const { dailySms, smsHistory } = profile;

  return (
    <div className="space-y-6 pb-8 max-w-4xl">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Daily SMS Learning
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Receive short, accessible educational safety tips without requiring continuous internet.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <span>
          Simulated SMS preview: Toggling enrollment or language updates your local demo profile
          and does not dispatch live telecom SMS messages.
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-lg">Today&apos;s Message Preview</CardTitle>
              <Badge variant={dailySms.enrolled ? "success" : "outline"}>
                {dailySms.enrolled ? "Active" : "Paused"}
              </Badge>
            </div>
            <CardDescription>
              Topic: {dailySms.topicTag} • {dailySms.language}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MessageSquareText className="h-3.5 w-3.5 text-teal-600" />
                  {dailySms.title}
                </span>
                <span>{dailySms.deliveryTime}</span>
              </div>
              <p className="text-sm leading-relaxed text-foreground">
                &ldquo;{dailySms.message}&rdquo;
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Recent Messages
              </p>
              {smsHistory.map((item) => (
                <div
                  key={item.day}
                  className="rounded-xl border border-border/80 bg-background p-3 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">{item.topic}</span>
                    <span className="text-muted-foreground">{item.day}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.excerpt}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">SMS Preferences</CardTitle>
            <CardDescription>
              Recipient: {dailySms.phoneNumberMasked}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between rounded-xl border border-border p-4">
              <div>
                <p className="text-sm font-semibold">Enable Daily SMS Tips</p>
                <p className="text-xs text-muted-foreground">
                  One low-bandwidth awareness tip per day
                </p>
              </div>
              <Switch
                checked={dailySms.enrolled}
                onCheckedChange={(checked) => updateSmsPreferences({ enrolled: checked })}
              />
            </div>

            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Globe className="h-3.5 w-3.5 text-primary" />
                Preferred Language
              </p>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => updateSmsPreferences({ language: lang })}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium transition-all ${
                      dailySms.language === lang
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    <span>{lang}</span>
                    {dailySms.language === lang && <CheckCircle2 className="h-4 w-4" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-secondary" />
                Delivery Time
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["07:30 AM", "08:00 AM", "05:30 PM"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateSmsPreferences({ deliveryTime: slot })}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                      dailySms.deliveryTime === slot
                        ? "border-secondary bg-secondary/10 text-secondary"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
