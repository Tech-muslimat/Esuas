"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Mic, Wifi, WifiOff } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LANGUAGE_STRINGS } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedAiCompanion } from "./Illustrations";
import { AiTutorWorkspace } from "@/components/interactive/AiTutorWorkspace";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function AiTutorCard() {
  const { profile, ageGroup, isOnline, accessibility } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const t = LANGUAGE_STRINGS[accessibility.language];
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <Card className="border-teal-200/80 dark:border-teal-500/25">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-4">
            <AnimatedAiCompanion ageGroup={ageGroup} />
            <div className="min-w-0 space-y-1.5">
              <Badge variant={isOnline ? "success" : "amber"} className="text-[11px]">
                {isOnline ? (
                  <>
                    <Wifi className="h-3 w-3" /> Demo Ready
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3 w-3" /> Offline Demo
                  </>
                )}
              </Badge>
              <h3 className="font-display text-lg font-bold leading-tight">
                {t.meetCompanion}
              </h3>
              <p className="text-xs text-muted-foreground">
                Ask {profile.mascotName} questions at your own pace.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" className="flex-1" onClick={() => setChatOpen(true)}>
              <MessageCircle className="h-4 w-4" />
              Start Chat
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setChatOpen(true)}
              aria-label="Voice mode"
              title="Voice mode"
            >
              <Mic className="h-4 w-4 text-teal-600" />
            </Button>
            <Button size="sm" variant="ghost" asChild>
              <Link href="/ai-tutor">Open Page</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={chatOpen} onOpenChange={setChatOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t.meetCompanion}</DialogTitle>
            <DialogDescription>
              {profile.mascotName} • Tailored for {cfg.label} ({cfg.ageRange})
            </DialogDescription>
          </DialogHeader>
          <AiTutorWorkspace compact />
        </DialogContent>
      </Dialog>
    </>
  );
}
