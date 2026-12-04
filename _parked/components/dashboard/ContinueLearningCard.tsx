"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, PlayCircle } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LANGUAGE_STRINGS } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LessonIllustration } from "./Illustrations";
import { LessonQuizModal } from "@/components/interactive/LessonQuizModal";

export function ContinueLearningCard() {
  const { profile, accessibility } = useSafeSteps();
  const t = LANGUAGE_STRINGS[accessibility.language];
  const [modalOpen, setModalOpen] = useState(false);

  const currentLesson =
    profile.lessons.find((l) => l.status === "current") ??
    profile.lessons[profile.lessons.length - 1];

  return (
    <>
      <Card className="border-primary/20 shadow-card">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <LessonIllustration type={currentLesson.illustrationType} />

            <div className="flex-1 space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge>{t.continueLearning}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {currentLesson.durationMinutes} min • +{currentLesson.xpReward} XP
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                  {currentLesson.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {currentLesson.shortDescription}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{currentLesson.moduleTag}</span>
                  <span className="font-medium text-foreground">
                    {currentLesson.progressPercent}%
                  </span>
                </div>
                <Progress
                  value={currentLesson.progressPercent}
                  className="h-2"
                  indicatorClassName="bg-gradient-to-r from-primary to-secondary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <Button onClick={() => setModalOpen(true)}>
                  <PlayCircle className="h-4 w-4" />
                  {t.continueLearning}
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/lessons/${currentLesson.id}`}>Full View</Link>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <LessonQuizModal
        lesson={currentLesson}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  );
}
