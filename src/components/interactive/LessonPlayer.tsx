"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Captions,
  Lock,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { LessonItem } from "@/types/dashboard";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { speakText, stopSpeaking } from "@/lib/speech";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PictureOptionIcon } from "./PictureOptionIcon";

interface LessonPlayerProps {
  lesson: LessonItem;
  onFinishClose?: () => void;
}

export function LessonPlayer({ lesson, onFinishClose }: LessonPlayerProps) {
  const {
    profile,
    accessibility,
    completeLessonQuiz,
    recordQuizAttempt,
    updateLessonProgress,
    savePrivateReflection,
  } = useSafeSteps();

  const [phase, setPhase] = useState<"learn" | "activity" | "quiz" | "passed">("learn");
  const [slideIdx, setSlideIdx] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  // Interactive activity state
  const [activityChoiceIdx, setActivityChoiceIdx] = useState<number | null>(null);
  const [reflectionText, setReflectionText] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [unlockResult, setUnlockResult] = useState<{
    unlockedNextId: string | null;
    xpGained: number;
  } | null>(null);

  const totalSlides = lesson.slides.length;
  const currentSlide = lesson.slides[slideIdx];
  const allAnswered = lesson.quiz.every((q) => selectedAnswers[q.id] !== undefined);
  const allCorrect = lesson.quiz.every((q) => selectedAnswers[q.id] === q.correctIndex);

  const progressValue =
    phase === "passed"
      ? 100
      : phase === "quiz"
      ? 80
      : phase === "activity"
      ? 60
      : Math.round(((slideIdx + 1) / (totalSlides + 2)) * 100);

  const handleNextSlide = () => {
    stopSpeaking();
    if (slideIdx + 1 < totalSlides) {
      const next = slideIdx + 1;
      setSlideIdx(next);
      updateLessonProgress(lesson.id, Math.round(((next + 1) / (totalSlides + 2)) * 100));
    } else {
      setPhase("activity");
      updateLessonProgress(lesson.id, 60);
    }
  };

  const handleSaveReflection = () => {
    if (!reflectionText.trim()) return;
    savePrivateReflection(lesson.id, lesson.title, reflectionText);
    setReflectionSaved(true);
    setReflectionText("");
  };

  const handleQuizSubmit = () => {
    setSubmitted(true);
    recordQuizAttempt(lesson.id, selectedAnswers);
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
    <div className="space-y-4">
      {/* Progress Bar & Step Indicator */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{lesson.moduleTitle}</span>
          <span>
            {phase === "learn" && `1. Lesson Card (${slideIdx + 1}/${totalSlides})`}
            {phase === "activity" && "2. Interactive Activity"}
            {phase === "quiz" && "3. Knowledge Assessment"}
            {phase === "passed" && "4. Completed"}
          </span>
        </div>
        <Progress value={progressValue} />
      </div>

      {/* PHASE 1: LEARN */}
      {phase === "learn" && currentSlide && (
        <div className="space-y-4">
          {slideIdx === 0 && lesson.learningObjectives.length > 0 && (
            <div className="rounded-xl border border-primary/20 dark:border-primary/30 bg-muted/60 dark:bg-primary/15 p-3.5 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />
                Learning Objectives
              </p>
              <ul className="space-y-1 text-xs text-foreground/90 list-disc list-inside">
                {lesson.learningObjectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-muted/40 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-base sm:text-lg font-semibold text-foreground">
                {currentSlide.title}
              </h4>
              <div className="flex items-center gap-1.5">
                {accessibility.readAloudEnabled && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      speakText(
                        `${currentSlide.title}. ${
                          accessibility.simpleLanguageMode && currentSlide.simpleBody
                            ? currentSlide.simpleBody
                            : currentSlide.body
                        }. ${currentSlide.keyTakeaway}`
                      )
                    }
                  >
                    <Volume2 className="h-3.5 w-3.5 text-primary" />
                    Listen
                  </Button>
                )}
                {accessibility.captionsEnabled && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTranscript((v) => !v)}
                  >
                    <Captions className="h-3.5 w-3.5" />
                    Transcript
                  </Button>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
              {accessibility.simpleLanguageMode && currentSlide.simpleBody
                ? currentSlide.simpleBody
                : currentSlide.body}
            </p>

            <div className="rounded-xl border border-secondary/25 bg-eswas-tealTint/70 p-3 text-xs sm:text-sm font-medium text-eswas-ink dark:border-secondary/35 dark:bg-secondary/15 dark:text-[#a7f3f8]">
              Key Takeaway: {currentSlide.keyTakeaway}
            </div>

            {showTranscript && (
              <div className="rounded-xl border border-border bg-card p-3 text-xs text-muted-foreground">
                <strong className="text-foreground">Audio Transcript:</strong> {lesson.transcript}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
            >
              Previous
            </Button>
            <div className="flex items-center gap-2">
              <Button onClick={handleNextSlide}>
                {slideIdx + 1 < totalSlides ? "Next Card" : "Interactive Activity"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: INTERACTIVE ACTIVITY */}
      {phase === "activity" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-secondary/25 dark:border-secondary/30 bg-eswas-tealTint/40 dark:bg-secondary/10 p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Interactive Activity • {lesson.activity.title}
            </p>
            <p className="text-sm font-medium text-foreground leading-relaxed">
              {lesson.activity.prompt}
            </p>

            {lesson.activity.choices && (
              <div className="space-y-2 pt-1">
                {lesson.activity.choices.map((choice, idx) => {
                  const chosen = activityChoiceIdx === idx;
                  return (
                    <div key={choice.label} className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setActivityChoiceIdx(idx)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all ${
                          chosen
                            ? "border-primary bg-primary/10 text-primary font-semibold"
                            : "border-border bg-card hover:bg-muted"
                        }`}
                      >
                        {choice.label}
                      </button>
                      {chosen && (
                        <p className="rounded-lg bg-card border border-border px-3 py-2 text-xs text-foreground/90">
                          {choice.feedback}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {lesson.activity.type === "reflection" && (
              <div className="space-y-2.5 pt-1">
                <textarea
                  rows={3}
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  placeholder={lesson.activity.reflectionPrompt ?? "Write a private reflection..."}
                  className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
                    Private to your profile only — never shared with parents or moderators.
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={!reflectionText.trim()}
                    onClick={handleSaveReflection}
                  >
                    {reflectionSaved ? "Saved Privately" : "Save Private Reflection"}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button variant="outline" size="sm" onClick={() => setPhase("learn")}>
              Back to Lesson
            </Button>
            <Button
              onClick={() => {
                setPhase("quiz");
                updateLessonProgress(lesson.id, 80);
              }}
            >
              Start Assessment Quiz
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* PHASE 3: KNOWLEDGE ASSESSMENT */}
      {phase === "quiz" && (
        <div className="space-y-4">
          <div className="rounded-xl bg-eswas-coralTint/70 dark:bg-accent/15 border border-eswas-coral/35 dark:border-accent/35 px-3.5 py-2.5 text-xs text-[#9b311b] dark:text-[#ffb4a2] space-y-1">
            <p className="inline-flex items-center gap-1.5 font-semibold">
              <Lock className="h-3.5 w-3.5" />
              Pass this quiz to unlock the next lesson and earn +{lesson.xpReward} XP.
            </p>
            <p className="opacity-90">
              Note: Quiz scores check educational understanding only—never personal safety or
              experiences.
            </p>
          </div>

          <div className="space-y-4">
            {lesson.quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const isWrong = submitted && chosen !== q.correctIndex;
              return (
                <div key={q.id} className="rounded-xl border border-border p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {qIdx + 1}. {q.question}
                    </p>
                    {submitted &&
                      (isWrong ? (
                        <XCircle className="h-4 w-4 shrink-0 text-destructive mt-0.5" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary mt-0.5" />
                      ))}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrectOpt = q.correctIndex === optIdx;
                      let styleClass =
                        "border-border bg-background hover:bg-muted/70 text-foreground";
                      if (submitted) {
                        if (isCorrectOpt) {
                          styleClass =
                            "border-secondary bg-eswas-tealTint/70 text-eswas-ink dark:bg-secondary/20 dark:text-[#a7f3f8]";
                        } else if (isSelected && !isCorrectOpt) {
                          styleClass =
                            "border-destructive bg-destructive/10 text-destructive";
                        }
                      } else if (isSelected) {
                        styleClass =
                          "border-primary bg-primary/10 text-primary font-medium";
                      }

                      const picId = q.optionPictures?.[optIdx];
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all min-h-[48px] ${styleClass}`}
                        >
                          {picId && <PictureOptionIcon id={picId} />}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="rounded-lg bg-muted/60 px-3 py-2 text-xs text-foreground/90">
                      <strong>Review:</strong> {q.explanation}
                    </div>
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
                Retry Quiz
              </Button>
            ) : (
              <Button disabled={!allAnswered} onClick={handleQuizSubmit}>
                Check Answers &amp; Unlock
              </Button>
            )}
          </div>
        </div>
      )}

      {/* PHASE 4: PASSED */}
      {phase === "passed" && (
        <div className="rounded-2xl border border-secondary/30 dark:border-secondary/35 bg-eswas-tealTint/60 dark:bg-secondary/15 p-6 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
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
          {profile.ageGroup === "child" && (
            <p className="rounded-xl bg-eswas-coralTint dark:bg-accent/15 px-3.5 py-2 text-xs font-medium text-[#9b311b] dark:text-[#ffb4a2]">
              Weekly Family Mission unlocked in Parent View!
            </p>
          )}
          <div className="flex justify-center gap-2 pt-2">
            {onFinishClose ? (
              <Button onClick={onFinishClose}>
                <Sparkles className="h-4 w-4" />
                Back to Dashboard
              </Button>
            ) : (
              <Button asChild>
                <Link href="/learning-path">
                  <Sparkles className="h-4 w-4" />
                  Continue on Learning Path
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
