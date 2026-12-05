"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function RightsLawsPage() {
  const { profile, ageGroup } = useSafeSteps();
  const tSupport = useTranslations("support");
  const cfg = AGE_CONFIGS[ageGroup];
  const [filterStatus, setFilterStatus] = useState<"all" | "verified" | "draft">("all");

  const items = profile.rightsResources.filter((r) => {
    if (filterStatus === "verified")
      return r.verificationStatus === "Verified Educational Summary";
    if (filterStatus === "draft")
      return r.verificationStatus === "Draft — Pending Legal Review";
    return true;
  });

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {tSupport("rightsTitle")}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tSupport("rightsSubtitle")} ({cfg.label} • {cfg.ageRange})
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
          {(
            [
              { id: "all", label: "All" },
              { id: "verified", label: "Verified" },
              { id: "draft", label: "Draft" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                filterStatus === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const isDraft = item.verificationStatus === "Draft — Pending Legal Review";
          return (
            <Card key={item.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={isDraft ? "amber" : "success"}>
                    {isDraft ? (
                      <ShieldAlert className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {item.verificationStatus}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Reviewed {item.lastReviewedDate}
                  </span>
                </div>
                <CardTitle className="pt-2 text-lg">{item.title}</CardTitle>
                <CardDescription>
                  {item.legalBasis} • {item.articleOrProvision}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed text-foreground/90">{item.summary}</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                  {item.keyProtections.map((prot) => (
                    <li key={prot} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary mt-0.5" />
                      <span>{prot}</span>
                    </li>
                  ))}
                </ul>
                <p className="rounded-xl bg-muted/40 px-3.5 py-2 text-xs text-muted-foreground">
                  <strong className="text-foreground">Support Pathway:</strong>{" "}
                  {item.supportPathway}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
