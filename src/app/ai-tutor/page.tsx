"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AnimatedAiCompanion } from "@/components/dashboard/Illustrations";
import { AiTutorWorkspace } from "@/components/interactive/AiTutorWorkspace";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function AiTutorContent() {
  const searchParams = useSearchParams();
  const lessonParam = searchParams.get("lesson") ?? undefined;
  const tTutor = useTranslations("aiTutor");
  const tCommon = useTranslations("common");
  const { profile, ageGroup, resetTutorChat } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];

  return (
    <div className="max-w-5xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {tTutor("title")}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {profile.mascotName} • {cfg.label} ({cfg.ageRange}) — {tTutor("subtitle")}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={resetTutorChat}>
          <RotateCcw className="h-4 w-4" /> {tCommon("reset")}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-4">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
            <AnimatedAiCompanion ageGroup={ageGroup} />
            <h3 className="font-display text-lg font-bold">{profile.mascotName}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {profile.tutorRoleDescription}
            </p>
            <p className="text-[11px] text-secondary pt-1">
              Conversations stay private and never pressure personal disclosure.
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-8">
          <CardContent className="p-5 sm:p-6">
            <AiTutorWorkspace initialLessonTitle={lessonParam} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AiTutorPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading...</div>}>
      <AiTutorContent />
    </Suspense>
  );
}
