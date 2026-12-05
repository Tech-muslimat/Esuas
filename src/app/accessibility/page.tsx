"use client";

import React from "react";
import { Volume2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getSpeechLangCode } from "@/lib/i18n";
import { speakText } from "@/lib/speech";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function AccessibilityCenterPage() {
  const { accessibility, updateAccessibility } = useSafeSteps();
  const tSupport = useTranslations("support");
  const tCommon = useTranslations("common");

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">{tSupport("a11yTitle")}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          {tSupport("a11ySubtitle")}
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{tCommon("languageLabel")}</CardTitle>
        </CardHeader>
        <CardContent>
          <LanguageSelector variant="cards" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Reading &amp; Visual Comfort</CardTitle>
          <CardDescription>Keyboard navigation (Tab / Enter / Esc) is supported everywhere.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "normal", label: "Normal Text" },
                { id: "large", label: "Large Text" },
                { id: "xl", label: "Extra Large" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateAccessibility({ fontSize: opt.id })}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                  accessibility.fontSize === opt.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:bg-muted"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="divide-y divide-border/70 rounded-xl border border-border">
            {[
              {
                label: "High Contrast Mode",
                desc: "Stronger borders and text contrast",
                checked: accessibility.highContrast,
                onChange: (v: boolean) => updateAccessibility({ highContrast: v }),
              },
              {
                label: "Simple Language Mode",
                desc: "Shorter, clearer lesson text",
                checked: accessibility.simpleLanguageMode,
                onChange: (v: boolean) => updateAccessibility({ simpleLanguageMode: v }),
              },
              {
                label: "Read-Aloud Audio",
                desc: "Listen to lesson cards and tutor replies",
                checked: accessibility.readAloudEnabled,
                onChange: (v: boolean) => updateAccessibility({ readAloudEnabled: v }),
              },
              {
                label: "Captions & Transcripts",
                desc: "Show full text transcripts inside lessons",
                checked: accessibility.captionsEnabled,
                onChange: (v: boolean) => updateAccessibility({ captionsEnabled: v }),
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3.5">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch checked={item.checked} onCheckedChange={item.onChange} />
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              speakText(
                tSupport("a11ySubtitle"),
                undefined,
                getSpeechLangCode(accessibility.language)
              )
            }
          >
            <Volume2 className="h-4 w-4" /> Test Read-Aloud
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
