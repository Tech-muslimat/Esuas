"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Lock, Sparkles } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonPlayer } from "@/components/interactive/LessonPlayer";

export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const { profile } = useSafeSteps();

  const lesson = profile.lessons.find((l) => l.id === params.id);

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
          <div className="flex items-center gap-2 text-eswas-coral mb-2">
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
        </CardHeader>

        <CardContent>
          <LessonPlayer key={lesson.id} lesson={lesson} />
        </CardContent>
      </Card>
    </div>
  );
}
