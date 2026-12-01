"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquareText, Settings2 } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SmsPreferencesPanel } from "@/components/interactive/SmsPreferencesPanel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function DailySmsCard() {
  const { profile } = useSafeSteps();
  const { dailySms } = profile;
  const [prefsOpen, setPrefsOpen] = useState(false);

  return (
    <>
      <Card>
        <CardHeader className="pb-2.5">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-base flex items-center gap-2">
              <MessageSquareText className="h-4 w-4 text-teal-600" />
              Daily SMS Lesson
            </CardTitle>
            <Badge variant={dailySms.subscriptionStatus === "active" ? "success" : "outline"}>
              {dailySms.language}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <p className="rounded-xl bg-muted/40 p-3 text-xs leading-relaxed text-foreground/90">
            &ldquo;{dailySms.message}&rdquo;
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setPrefsOpen(true)}
            >
              <Settings2 className="h-3.5 w-3.5" />
              SMS Preferences
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/daily-sms">History</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={prefsOpen} onOpenChange={setPrefsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Daily SMS Preferences</DialogTitle>
            <DialogDescription>
              Simulated SMS enrollment, language, and delivery schedule.
            </DialogDescription>
          </DialogHeader>
          <SmsPreferencesPanel />
        </DialogContent>
      </Dialog>
    </>
  );
}
