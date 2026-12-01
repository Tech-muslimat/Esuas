"use client";

import React, { useEffect, useState } from "react";
import { LockKeyhole, ShieldAlert } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PasscodeGateModal() {
  const { pendingAgeTarget, cancelAgeSwitch, confirmAgeSwitchWithPasscode } =
    useSafeSteps();

  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pendingAgeTarget) {
      setCode("");
      setError(false);
    }
  }, [pendingAgeTarget]);

  if (!pendingAgeTarget) return null;

  const targetCfg = AGE_CONFIGS[pendingAgeTarget];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = confirmAgeSwitchWithPasscode(code);
    if (!ok) {
      setError(true);
      setCode("");
    }
  };

  return (
    <Dialog
      open={Boolean(pendingAgeTarget)}
      onOpenChange={(open) => {
        if (!open) cancelAgeSwitch();
      }}
    >
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <DialogTitle>Enter {targetCfg.label} Passcode</DialogTitle>
          <DialogDescription>
            A passcode is required before entering{" "}
            <strong>
              {targetCfg.label} ({targetCfg.ageRange})
            </strong>
            .
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="age-passcode-input"
              className="text-xs font-semibold text-muted-foreground"
            >
              Passcode
            </label>
            <Input
              id="age-passcode-input"
              type="password"
              inputMode="numeric"
              autoFocus
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                if (error) setError(false);
              }}
              placeholder="••••"
              className="text-center text-lg tracking-[0.4em]"
            />
            {error && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                Incorrect passcode. Please try again.
              </p>
            )}
          </div>

          <p className="rounded-xl bg-muted/60 px-3 py-2 text-[11px] text-muted-foreground">
            Demo default passcode: <strong>1234</strong> (customizable per age group in Parent
            &amp; Educator Area).
          </p>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={cancelAgeSwitch}>
              Cancel
            </Button>
            <Button type="submit" disabled={!code.trim()}>
              Unlock &amp; Enter
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
