"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, PlayCircle, Sparkles, WifiOff } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LessonIllustration } from "./Illustrations";
import { LessonQuizModal } from "@/components/interactive/LessonQuizModal";

export function ContinueLearningCard() {
  const { profile, isOnline } = useSafeSteps();
  const [modalOpen, setModalOpen] = useState(false);

  const currentLesson =
    profile.lessons.find((l) => l.status === "current") ??
    profile.lessons[profile.lessons.length - 1];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
      >
        <Card className="overflow-hidden border-primary/20 shadow-card">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge>Continue Learning</Badge>
                <Badge variant="outline">{currentLesson.moduleTag}</Badge>
              </div>
              <div className="flex items-center gap-2">
                {currentLesson.offlineReady && (
                  <Badge variant="secondary">
                    {!isOnline && <WifiOff className="h-3 w-3" />}
                    Offline Cached
                  </Badge>
                )}
                <Badge variant="amber">
                  <Sparkles className="h-3 w-3" />+{currentLesson.xpReward} XP
                </Badge>
              </div>
            </div>
            <CardTitle className="pt-2 text-xl">{currentLesson.title}</CardTitle>
          </CardHeader>

          <CardContent className="pt-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <LessonIllustration type={currentLesson.illustrationType} />

              <div className="flex-1 space-y-3 min-w-0">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentLesson.shortDescription}
                </p>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-foreground">
                      Progress: {currentLesson.progressPercent}%
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {currentLesson.durationMinutes} min estimated
                    </span>
                  </div>
                  <Progress
                    value={currentLesson.progressPercent}
                    className="h-2.5"
                    indicatorClassName="bg-gradient-to-r from-primary to-secondary"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Button onClick={() => setModalOpen(true)}>
                    <PlayCircle className="h-4 w-4" />
                    Continue Learning
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={`/lessons/${currentLesson.id}`}>
                      Open Full Lesson View
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <LessonQuizModal
        lesson={currentLesson}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  );
}
