"use client";

import React, { useState } from "react";
import { LifeBuoy, ShieldAlert, EyeOff, Eye, CheckCircle2, Lock } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HelpSupportPage() {
  const { profile } = useSafeSteps();
  const [hidden, setHidden] = useState(false);

  return (
    <div className="space-y-6 pb-8 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Help &amp; Verified Support
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Safe, discreet access to support guidance and verified directory standards.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setHidden((p) => !p)}>
          {hidden ? (
            <>
              <Eye className="h-4 w-4" /> Show Support Details
            </>
          ) : (
            <>
              <EyeOff className="h-4 w-4" /> Discreet Hide
            </>
          )}
        </Button>
      </div>

      {hidden ? (
        <Card>
          <CardContent className="p-8 text-center space-y-3">
            <Lock className="h-8 w-8 mx-auto text-muted-foreground" />
            <p className="font-display font-semibold">Discreet Mode Active</p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Support guidance is temporarily hidden from view. Click &ldquo;Show Support
              Details&rdquo; when you are in a private setting.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Important Verification Standard</p>
              <p className="mt-1">
                Safe Steps never displays fabricated organizations or unverified emergency phone
                numbers as real. Before live deployment, administrators must connect officially
                confirmed Ethiopian regional hotlines, public hospital One-Stop Centers, and
                registered legal-aid services.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {profile.supportResources.map((res) => (
              <Card
                key={res.id}
                className={
                  res.isVerificationNotice
                    ? "border-amber-200 dark:border-amber-500/30"
                    : "border-teal-200/80 dark:border-teal-500/30"
                }
              >
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={res.isVerificationNotice ? "amber" : "secondary"}>
                      <LifeBuoy className="h-3 w-3" /> {res.role}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{res.availability}</span>
                  </div>
                  <CardTitle className="pt-2 text-lg">{res.name}</CardTitle>
                  <CardDescription className="text-sm text-foreground/85 pt-1">
                    {res.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-xl bg-muted/50 px-4 py-3 text-xs sm:text-sm font-semibold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                    <span>{res.contactLabel}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
