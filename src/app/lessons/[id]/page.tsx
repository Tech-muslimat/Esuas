"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, Candy, Clock, Lock, Sparkles } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonIllustration } from "@/components/dashboard/Illustrations";
import { LessonPlayer } from "@/components/interactive/LessonPlayer";

export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const { profile, ageGroup, childCandySummary } = useSafeSteps();

  const lesson = profile.lessons.find((l) => l.id === params.id);

  if (!lesson) {
    return (
      <Card className="max-w-xl mx-auto mt-8">
        <CardHeader>
          <CardTitle>Lesson Not Found in Active Age Profile</CardTitle>
          <CardDescription>
            Each age group maintains isolated lessons. Return to your Dashboard or Learning Path to
            choose an available lesson.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/learning-path">Learning Path</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (lesson.status === "locked") {
    return (
      <Card className="max-w-xl mx-auto mt-8">
        <CardHeader>
          <div className="flex items-center gap-2 text-eswas-coral mb-2">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase">Lesson Locked</span>
          </div>
          <CardTitle>{lesson.title}</CardTitle>
          <CardDescription>
            Complete and pass the previous lesson&apos;s quiz in this module to unlock this lesson.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/learning-path">Return to Learning Path</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const isBoysChild = ageGroup === "child" && lesson.learningPathScope === "boys";
  const isAdult = ageGroup === "adult";

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Top Full-Page Navigation Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" className="rounded-xl" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" /> Dashboard
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="rounded-xl" asChild>
            <Link href="/learning-path">
              <BookOpen className="h-4 w-4" /> Full Learning Path
            </Link>
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge>{lesson.moduleTag}</Badge>
          <Badge variant="amber">
            <Sparkles className="h-3 w-3" /> +{lesson.xpReward} XP
          </Badge>
          {ageGroup === "child" && (
            <Badge variant="outline" className="bg-white">
              <Candy className="h-3.5 w-3.5 text-eswas-coral" />
              {childCandySummary.totalCandies} Candies
            </Badge>
          )}
        </div>
      </div>

      {/* Full-Width Flourished Lesson Header */}
      <div
        className={cn(
          "relative overflow-hidden border p-6 sm:p-8 text-white shadow-xl",
          isAdult ? "rounded-2xl" : "rounded-3xl",
          isBoysChild
            ? "border-eswas-teal/25 bg-gradient-to-br from-[#0e7c86] via-[#136073] to-[#7a2e7e]"
            : isAdult
            ? "border-eswas-plum/30 bg-gradient-to-r from-eswas-ink via-[#5d2061] to-eswas-teal"
            : "border-eswas-plum/20 bg-gradient-to-br from-[#7a2e7e] via-[#8d3b8f] to-[#0e7c86]"
        )}
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/90">
              <span className="rounded-full bg-white/15 px-3 py-1">{lesson.moduleTitle}</span>
              {lesson.settingTag && (
                <span className="rounded-full bg-white/15 px-3 py-1">{lesson.settingTag}</span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
                <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} min
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {lesson.title}
            </h1>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {lesson.shortDescription}
            </p>
          </div>

          <div className="hidden sm:block shrink-0 rounded-2xl bg-white/95 p-1.5 shadow-md">
            <LessonIllustration type={lesson.illustrationType} />
          </div>
        </div>
      </div>

      {/* Spacious Full-Page Lesson Workspace */}
      <Card
        className={cn(
          "shadow-card border-2 border-border/80 bg-card",
          isAdult ? "rounded-2xl" : "rounded-3xl"
        )}
      >
        <CardContent className="p-5 sm:p-8 lg:p-10">
          <LessonPlayer key={lesson.id} lesson={lesson} />
        </CardContent>
      </Card>
    </div>
  );
}
