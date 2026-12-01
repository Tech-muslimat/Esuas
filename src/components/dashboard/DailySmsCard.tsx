"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquareText, Globe, CheckCircle2, Settings2 } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { DailySmsMessage } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const LANGUAGES: DailySmsMessage["language"][] = [
  "English",
  "Amharic",
  "Afaan Oromo",
  "Tigrigna",
];

export function DailySmsCard() {
  const { profile, updateSmsPreferences } = useSafeSteps();
  const { dailySms } = profile;
  const [prefsOpen, setPrefsOpen] = useState(false);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300">
                <MessageSquareText className="h-4 w-4" />
              </div>
              <CardTitle className="text-base">Daily Learning Message</CardTitle>
            </div>
            <Badge variant={dailySms.enrolled ? "success" : "outline"}>
              {dailySms.enrolled ? "SMS Enrolled (Demo)" : "SMS Paused"}
            </Badge>
          </div>
          <CardDescription>
            Offline-accessible SMS micro-lesson • {dailySms.topicTag}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-2xl border border-border bg-muted/40 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
              <span>{dailySms.title}</span>
              <span>{dailySms.deliveryTime}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-foreground">
              &ldquo;{dailySms.message}&rdquo;
            </p>
            <p className="text-[10px] text-muted-foreground">
              Simulated SMS preview — no real carrier SMS is dispatched in this demo.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Globe className="h-3.5 w-3.5 text-primary" />
              <span>
                Language: <strong className="text-foreground">{dailySms.language}</strong>
              </span>
            </div>
            <span className="text-muted-foreground">{dailySms.phoneNumberMasked}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setPrefsOpen(true)}
            >
              <Settings2 className="h-3.5 w-3.5" />
              Manage SMS Preferences
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/daily-sms">View History</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={prefsOpen} onOpenChange={setPrefsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Daily SMS Preferences</DialogTitle>
            <DialogDescription>
              Customize your simulated daily awareness SMS settings for this profile.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-border p-3.5">
              <div>
                <p className="text-sm font-semibold">Daily SMS Enrollment</p>
                <p className="text-xs text-muted-foreground">
                  Receive one short educational tip daily ({dailySms.deliveryTime})
                </p>
              </div>
              <Switch
                checked={dailySms.enrolled}
                onCheckedChange={(checked) => updateSmsPreferences({ enrolled: checked })}
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Preferred Language
              </p>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => updateSmsPreferences({ language: lang })}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                      dailySms.language === lang
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    <span>{lang}</span>
                    {dailySms.language === lang && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Delivery Window
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["07:30 AM", "12:30 PM", "05:30 PM"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateSmsPreferences({ deliveryTime: slot })}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-medium ${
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

            <p className="rounded-xl bg-muted/60 p-3 text-[11px] text-muted-foreground">
              Demo notice: Preferences are saved locally for this age profile only. Real SMS
              gateways are not connected in this prototype.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
