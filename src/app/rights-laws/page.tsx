"use client";

import React from "react";
import { Scale, CheckCircle2, BookOpen, Info } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function RightsLawsPage() {
  const { profile, ageGroup } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];

  return (
    <div className="space-y-6 pb-8 max-w-4xl">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Ethiopian Rights &amp; Laws
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Age-adapted legal literacy for {cfg.label} ({cfg.ageRange}).
        </p>
      </div>

      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 text-xs text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <span>
          Educational overview only: These summaries highlight key protections in Ethiopian law
          to build awareness and are not formal legal advice. Consult a qualified legal aid office
          for specific legal matters.
        </span>
      </div>

      <div className="space-y-4">
        {profile.rightsResources.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="secondary">
                  <Scale className="h-3 w-3" /> {item.category}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <BookOpen className="h-3.5 w-3.5" /> {item.legalBasis}
                </span>
              </div>
              <CardTitle className="pt-2 text-lg">{item.title}</CardTitle>
              <CardDescription className="text-sm text-foreground/85 pt-1">
                {item.summary}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-muted/40 p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Key Protections
                </p>
                <ul className="space-y-2">
                  {item.keyProtections.map((prot) => (
                    <li key={prot} className="flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                      <span>{prot}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
