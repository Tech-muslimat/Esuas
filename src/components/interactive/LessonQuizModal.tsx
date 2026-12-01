"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Lock, Sparkles, ArrowRight, RotateCcw, WifiOff } from "lucide-react";
import { LessonItem } from "@/types/dashboard";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface LessonQuizModalProps {
  lesson: LessonItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LessonQuizModal({ lesson, open, onOpenChange }: LessonQuizModalProps) {
  const { completeLessonQuiz, updateLessonProgress, isOnline } = useSafeSteps();
  const [phase, setPhase] = useState<"learn" | "quiz" | "passed">("learn");
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [unlockResult, setUnlockResult] = useState<{
    unlockedNextId: string | null;
    xpGained: number;
  } | null>(null);

  useEffect(() => {
    if (open && lesson) {
      setPhase("learn");
      setSlideIdx(0);
      setSelectedAnswers({});
      setSubmitted(false);
      setUnlockResult(null);
    }
  }, [open, lesson]);

  if (!lesson) return null;

  const totalSlides = lesson.slides.length;
  const currentSlide = lesson.slides[slideIdx];
  const allAnswered = lesson.quiz.every((q) => selectedAnswers[q.id] !== undefined);
  const allCorrect = lesson.quiz.every((q) => selectedAnswers[q.id] === q.correctIndex);

  const handleNextSlide = () => {
    if (slideIdx + 1 < totalSlides) {
      const next = slideIdx + 1;
      setSlideIdx(next);
      updateLessonProgress(lesson.id, Math.round(((next + 1) / (totalSlides + 1)) * 100));
    } else {
      setPhase("quiz");
      updateLessonProgress(lesson.id, 75);
    }
  };

  const handleQuizSubmit = () => {
    setSubmitted(true);
    if (allCorrect) {
      const result = completeLessonQuiz(lesson.id);
      setUnlockResult(result);
      setPhase("passed");
    }
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge>{lesson.moduleTag}</Badge>
            <Badge variant="amber">+{lesson.xpReward} XP</Badge>
            {lesson.offlineReady && (
              <Badge variant="secondary">
                {!isOnline && <WifiOff className="h-3 w-3" />}
                Offline Ready
              </Badge>
            )}
          </div>
          <DialogTitle>{lesson.title}</DialogTitle>
          <DialogDescription>{lesson.shortDescription}</DialogDescription>
        </DialogHeader>

        {phase === "learn" && currentSlide && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  Lesson Card {slideIdx + 1} of {totalSlides}
                </span>
                <span>Quiz unlocks next</span>
              </div>
              <Progress value={((slideIdx + 1) / (totalSlides + 1)) * 100} />
            </div>

            <div className="rounded-2xl border border-border bg-muted/40 p-5 space-y-3">
              <h4 className="font-display text-base font-semibold text-foreground">
                {currentSlide.title}
              </h4>
              <p className="text-sm leading-relaxed text-foreground/90">{currentSlide.body}</p>
              <div className="rounded-xl border border-teal-200 bg-teal-50/80 p-3 text-xs font-medium text-teal-900 dark:border-teal-500/30 dark:bg-teal-950/40 dark:text-teal-200">
                Key Takeaway: {currentSlide.keyTakeaway}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <Button
                variant="outline"
                size="sm"
                disabled={slideIdx === 0}
                onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
              >
                Previous
              </Button>
              <Button onClick={handleNextSlide}>
                {slideIdx + 1 < totalSlides ? "Next Card" : "Start Verification Quiz"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {phase === "quiz" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Lock className="h-3.5 w-3.5" />
                Complete this quiz correctly to unlock the next lesson on your path.
              </span>
            </div>

            <div className="space-y-4">
              {lesson.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                return (
                  <div key={q.id} className="rounded-xl border border-border p-4 space-y-2.5">
                    <p className="text-sm font-semibold text-foreground">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;
                        let styleClass =
                          "border-border bg-background hover:bg-muted/70 text-foreground";
                        if (submitted) {
                          if (isCorrectOpt) {
                            styleClass =
                              "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200";
                          } else if (isSelected && !isCorrectOpt) {
                            styleClass =
                              "border-destructive bg-destructive/10 text-destructive";
                          }
                        } else if (isSelected) {
                          styleClass =
                            "border-primary bg-primary/10 text-primary font-medium";
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all ${styleClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {submitted && (
                      <p className="text-xs text-muted-foreground pt-1">{q.explanation}</p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button variant="ghost" size="sm" onClick={() => setPhase("learn")}>
                Review Lesson
              </Button>
              {submitted && !allCorrect ? (
                <Button variant="secondary" onClick={handleRetryQuiz}>
                  <RotateCcw className="h-4 w-4" />
                  Try Quiz Again
                </Button>
              ) : (
                <Button disabled={!allAnswered} onClick={handleQuizSubmit}>
                  Check Answers &amp; Unlock
                </Button>
              )}
            </div>
          </div>
        )}

        {phase === "passed" && (
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="font-display text-xl font-bold text-foreground">
              Lesson Completed!
            </h4>
            <p className="text-sm text-muted-foreground">
              {unlockResult && unlockResult.xpGained > 0
                ? `You earned +${unlockResult.xpGained} XP and unlocked the next step in your learning path.`
                : "Great review! You kept your knowledge sharp."}
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button onClick={() => onOpenChange(false)}>
                <Sparkles className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
