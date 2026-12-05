"use client";

import React from "react";
import { Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { AdultTrack } from "@/types/dashboard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AdultCompletionCertificateModal({
  open,
  onOpenChange,
  learnerName,
  track,
  completedCount,
  totalCount,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  learnerName: string;
  track: AdultTrack;
  completedCount: number;
  totalCount: number;
}) {
  const trackLabel =
    track === "campus-work"
      ? "Campus & Work Dignity and Safety"
      : "Home & Family Equity, Child Protection & Survivor Support";
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-eswas-coral" />
            Learning Milestone Certificate (Demo)
          </DialogTitle>
          <DialogDescription>
            Local educational completion record for {learnerName}.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-2xl border-2 border-eswas-plum/25 bg-gradient-to-br from-[#fdf8fc] via-white to-[#e0f3f4]/60 p-6 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-eswas-plum text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-eswas-teal">
            እሷስ • Adult Curriculum Milestone
          </p>
          <h4 className="font-display text-xl font-bold text-eswas-ink">{learnerName}</h4>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Track: <strong className="text-foreground">{trackLabel}</strong>
          </p>
          <Badge variant={allCompleted ? "success" : "amber"} className="text-xs">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {completedCount} of {totalCount} Modules Completed
          </Badge>
          <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
            Prototype completion record stored locally on your device. This educational summary is
            not formal legal accreditation.
          </p>
        </div>

        <div className="flex justify-end">
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
