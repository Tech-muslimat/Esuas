"use client";

import React from "react";
import { CheckCircle2, Clock, Globe, PauseCircle, PlayCircle, XCircle } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function SmsPreferencesPanel() {
  const { profile, updateSmsPreferences } = useSafeSteps();
  const { dailySms } = profile;

  return (
    <div className="space-y-5">
      {/* Subscription Controls: Active / Pause / Unsubscribe */}
      <div className="rounded-xl border border-border p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">Subscription Status</p>
            <p className="text-xs text-muted-foreground">
              Status: <strong>{dailySms.deliveryStatus}</strong>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Button
            type="button"
            size="sm"
            variant={dailySms.subscriptionStatus === "active" ? "secondary" : "outline"}
            onClick={() => updateSmsPreferences({ subscriptionStatus: "active" })}
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Active
          </Button>
          <Button
            type="button"
            size="sm"
            variant={dailySms.subscriptionStatus === "paused" ? "amber" : "outline"}
            onClick={() => updateSmsPreferences({ subscriptionStatus: "paused" })}
          >
            <PauseCircle className="h-3.5 w-3.5" />
            Pause
          </Button>
          <Button
            type="button"
            size="sm"
            variant={dailySms.subscriptionStatus === "unsubscribed" ? "destructive" : "outline"}
            onClick={() => updateSmsPreferences({ subscriptionStatus: "unsubscribed" })}
          >
            <XCircle className="h-3.5 w-3.5" />
            Unsubscribe
          </Button>
        </div>
      </div>

      {/* Preferred Language (5 Languages) */}
      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Globe className="h-3.5 w-3.5 text-primary" />
          Preferred Language
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SUPPORTED_LANGUAGES.map((lang) => (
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

      {/* Delivery Schedule */}
      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-secondary" />
          Daily Delivery Window
        </p>
        <div className="grid grid-cols-3 gap-2">
          {["07:30 AM", "12:30 PM", "05:30 PM"].map((slot) => (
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

      <p className="rounded-xl bg-muted/60 p-3 text-[11px] text-muted-foreground">
        Simulated SMS notice: Preferences are saved locally for this age profile. Messages remain
        short and discreet with no personal info, and no live telecom SMS gateway is connected.
      </p>
    </div>
  );
}
