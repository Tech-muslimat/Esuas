"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Lock, RotateCcw, Sparkles } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const { profile, completeLessonQuiz, updateLessonProgress } = useSafeSteps();

  const lesson = profile.lessons.find((l) => l.id === params.id);
  const [slideIdx, setSlideIdx] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [passed, setPassed] = useState(false);

  if (!lesson) {
    return (
      <Card className="max-w-xl mx-auto mt-8">
        <CardHeader>
          <CardTitle>Lesson Not Found in Active Age Profile</CardTitle>
          <CardDescription>
            Each age group maintains isolated lessons. Return to your Learning Path to choose an
            available lesson.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/learning-path">
              <ArrowLeft className="h-4 w-4" /> Back to Learning Path
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (lesson.status === "locked") {
    return (
      <Card className="max-w-xl mx-auto mt-8">
        <CardHeader>
          <div className="flex items-center gap-2 text-amber-600 mb-2">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase">Lesson Locked</span>
          </div>
          <CardTitle>{lesson.title}</CardTitle>
          <CardDescription>
            Complete and pass the quiz in Lesson {lesson.order - 1} to unlock this lesson.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/learning-path">
              <ArrowLeft className="h-4 w-4" /> Return to Learning Path
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const slide = lesson.slides[slideIdx];
  const allAnswered = lesson.quiz.every((q) => answers[q.id] !== undefined);
  const allCorrect = lesson.quiz.every((q) => answers[q.id] === q.correctIndex);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/learning-path">
            <ArrowLeft className="h-4 w-4" /> Learning Path
          </Link>
        </Button>
        <div className="flex items-center gap-2">
          <Badge>{lesson.moduleTag}</Badge>
          <Badge variant="amber">
            <Sparkles className="h-3 w-3" /> +{lesson.xpReward} XP
          </Badge>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-1">
            <span>Step {lesson.order}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} min
            </span>
          </div>
          <CardTitle className="text-2xl">{lesson.title}</CardTitle>
          <CardDescription>{lesson.shortDescription}</CardDescription>
          <Progress
            value={passed ? 100 : showQuiz ? 80 : ((slideIdx + 1) / (lesson.slides.length + 1)) * 100}
            className="mt-3"
          />
        </CardHeader>

        <CardContent className="space-y-5">
          {!showQuiz && !passed && slide && (
            <>
              <div className="rounded-2xl border border-border bg-muted/40 p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Card {slideIdx + 1} of {lesson.slides.length}
                </p>
                <h3 className="font-display text-lg font-bold">{slide.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                  {slide.body}
                </p>
                <div className="rounded-xl border border-teal-200 bg-teal-50/80 p-3.5 text-xs sm:text-sm font-medium text-teal-900 dark:border-teal-500/30 dark:bg-teal-950/40 dark:text-teal-200">
                  Key Takeaway: {slide.keyTakeaway}
                </div>
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => {
                    if (slideIdx + 1 < lesson.slides.length) {
                      setSlideIdx((s) => s + 1);
                      updateLessonProgress(lesson.id, 65);
                    } else {
                      setShowQuiz(true);
                      updateLessonProgress(lesson.id, 80);
                    }
                  }}
                >
                  {slideIdx + 1 < lesson.slides.length ? "Next Card" : "Take Verification Quiz"}
                </Button>
              </div>
            </>
          )}

          {showQuiz && !passed && (
            <div className="space-y-4">
              {lesson.quiz.map((q, idx) => (
                <div key={q.id} className="rounded-2xl border border-border p-4 space-y-2.5">
                  <p className="text-sm font-semibold">
                    {idx + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const selected = answers[q.id] === optIdx;
                      const isCorrect = q.correctIndex === optIdx;
                      let cls = "border-border hover:bg-muted/70";
                      if (submitted) {
                        if (isCorrect) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40";
                        else if (selected) cls = "border-destructive bg-destructive/10";
                      } else if (selected) {
                        cls = "border-primary bg-primary/10 text-primary font-medium";
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: optIdx }))}
                          className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm transition-all ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && <p className="text-xs text-muted-foreground">{q.explanation}</p>}
                </div>
              ))}

              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setShowQuiz(false)}>
                  Review Cards
                </Button>
                {submitted && !allCorrect ? (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setAnswers({});
                      setSubmitted(false);
                    }}
                  >
                    <RotateCcw className="h-4 w-4" /> Try Again
                  </Button>
                ) : (
                  <Button
                    disabled={!allAnswered}
                    onClick={() => {
                      setSubmitted(true);
                      if (allCorrect) {
                        completeLessonQuiz(lesson.id);
                        setPassed(true);
                      }
                    }}
                  >
                    Submit Quiz
                  </Button>
                )}
              </div>
            </div>
          )}

          {passed && (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
              <h3 className="font-display text-xl font-bold">Quiz Passed! Next Lesson Unlocked</h3>
              <p className="text-sm text-muted-foreground">
                Your progress and XP have been updated for this age group.
              </p>
              <Button asChild>
                <Link href="/learning-path">Continue on Learning Path</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
