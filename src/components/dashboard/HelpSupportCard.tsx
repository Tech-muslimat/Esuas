"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LifeBuoy, ShieldAlert, ArrowRight, EyeOff, Eye } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function HelpSupportCard() {
  const { profile } = useSafeSteps();
  const [discreetMode, setDiscreetMode] = useState(false);

  return (
    <Card className="border-teal-200/80 dark:border-teal-500/25 bg-teal-50/40 dark:bg-teal-950/15">
      <CardHeader className="pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-600 text-white">
              <LifeBuoy className="h-4 w-4" />
            </div>
            <CardTitle className="text-base">Help &amp; Verified Support</CardTitle>
          </div>
          <button
            type="button"
            onClick={() => setDiscreetMode((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
            title="Toggle discreet view"
          >
            {discreetMode ? (
              <>
                <Eye className="h-3 w-3" /> Show
              </>
            ) : (
              <>
                <EyeOff className="h-3 w-3" /> Discreet
              </>
            )}
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {discreetMode ? (
          <p className="text-xs text-muted-foreground py-2">
            Support details are hidden for privacy. Click &ldquo;Show&rdquo; or open Help &amp;
            Support whenever you are in a private space.
          </p>
        ) : (
          <>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Need help or worried about someone&apos;s safety? Access guidance for speaking with
              trusted adults, hospital One-Stop Centers, and verified support directories.
            </p>

            <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-3 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Prototype disclosure: {profile.supportResources[0]?.name}. Official local emergency
                numbers must be verified before production use.
              </span>
            </div>

            <Button variant="secondary" size="sm" className="w-full" asChild>
              <Link href="/help-support">
                Open Support Resources
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
