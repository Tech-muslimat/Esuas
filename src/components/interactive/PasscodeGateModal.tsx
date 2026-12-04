"use client";

import React, { useEffect, useState } from "react";
import { LockKeyhole, ShieldAlert } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { ChildAgeBand, ChildAvatarId } from "@/types/dashboard";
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
  const {
    pendingAgeTarget,
    parentEducator,
    updateFamilyProfile,
    cancelAgeSwitch,
    confirmAgeSwitchWithPasscode,
  } = useSafeSteps();

  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  // First-time family setup state when no custom 4-digit PIN is configured yet
  const [nickname, setNickname] = useState(parentEducator.familyNickname);
  const [ageBand, setAgeBand] = useState<ChildAgeBand>(parentEducator.childAgeBand);
  const [avatarId, setAvatarId] = useState<ChildAvatarId>(parentEducator.childAvatarId);
  const [newPin, setNewPin] = useState("");
  const [pinError, setPinError] = useState("");

  useEffect(() => {
    if (pendingAgeTarget) {
      setCode("");
      setError(false);
      setNewPin("");
      setPinError("");
    }
  }, [pendingAgeTarget]);

  if (!pendingAgeTarget) return null;

  const targetCfg = AGE_CONFIGS[pendingAgeTarget];

  const handleCreateFamilyPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPin.trim();
    if (!/^\d{4}$/.test(cleaned)) {
      setPinError("Please enter a 4-digit numeric PIN (e.g., 4 digits).");
      return;
    }
    updateFamilyProfile({
      familyNickname: nickname.trim() || "Maya",
      childAvatarId: avatarId,
      childAgeBand: ageBand,
      childPin: cleaned,
    });
    // Now immediately unlock with the newly created PIN
    confirmAgeSwitchWithPasscode(cleaned);
  };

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
          <DialogTitle>
            {parentEducator.pinConfigured
              ? `Enter ${targetCfg.label} PIN`
              : "Set Your Family 4-Digit PIN"}
          </DialogTitle>
          <DialogDescription>
            {parentEducator.pinConfigured
              ? `Enter your parent PIN to open ${targetCfg.label} (${targetCfg.ageRange}).`
              : "Before leaving the child view, create your own 4-digit parent PIN and child nickname."}
          </DialogDescription>
        </DialogHeader>

        {!parentEducator.pinConfigured ? (
          <form onSubmit={handleCreateFamilyPin} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Child Nickname (no real name)
              </label>
              <Input
                maxLength={24}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Nickname"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(["5-7", "8-10"] as ChildAgeBand[]).map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => setAgeBand(band)}
                  className={`rounded-xl border py-2 text-xs font-semibold ${
                    ageBand === band
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  Ages {band}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {(["sun", "lion", "star", "tree"] as ChildAvatarId[]).map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setAvatarId(av)}
                  className={`rounded-xl border py-1.5 text-xs font-medium capitalize ${
                    avatarId === av
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Choose 4-Digit Parent PIN
              </label>
              <Input
                type="password"
                inputMode="numeric"
                maxLength={4}
                autoFocus
                value={newPin}
                onChange={(e) => {
                  setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4));
                  setPinError("");
                }}
                placeholder="4 digits"
                className="text-center text-lg tracking-[0.4em]"
              />
              {pinError && <p className="text-xs text-destructive">{pinError}</p>}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button type="button" variant="outline" onClick={cancelAgeSwitch}>
                Cancel
              </Button>
              <Button type="submit" disabled={newPin.length !== 4}>
                Save PIN &amp; Enter
              </Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="age-passcode-input"
                className="text-xs font-semibold text-muted-foreground"
              >
                4-Digit PIN
              </label>
              <Input
                id="age-passcode-input"
                type="password"
                inputMode="numeric"
                maxLength={4}
                autoFocus
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.replace(/\D/g, "").slice(0, 4));
                  if (error) setError(false);
                }}
                placeholder="••••"
                className="text-center text-lg tracking-[0.4em]"
              />
              {error && (
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive">
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                  Incorrect PIN. Please try again.
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button type="button" variant="outline" onClick={cancelAgeSwitch}>
                Cancel
              </Button>
              <Button type="submit" disabled={code.length !== 4}>
                Unlock &amp; Enter
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
