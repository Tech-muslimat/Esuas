"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LifeBuoy, ArrowRight, EyeOff, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function HelpSupportCard() {
  const [discreetMode, setDiscreetMode] = useState(false);

  return (
    <Card className="border-secondary/25 dark:border-secondary/30 bg-eswas-tealTint/45 dark:bg-secondary/10">
      <CardContent className="p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-display text-sm font-semibold">
            <LifeBuoy className="h-4 w-4 text-secondary" />
            Help &amp; Support
          </div>
          <button
            type="button"
            onClick={() => setDiscreetMode((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-muted-foreground hover:bg-muted"
          >
            {discreetMode ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            {discreetMode ? "Show" : "Hide"}
          </button>
        </div>

        {!discreetMode && (
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Trusted support guidance &amp; verified referral standards.
            </p>
            <Button variant="secondary" size="sm" asChild className="shrink-0">
              <Link href="/help-support">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
