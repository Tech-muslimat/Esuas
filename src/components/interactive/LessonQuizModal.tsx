"use client";

import React, { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { LessonItem } from "@/types/dashboard";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { LessonPlayer } from "./LessonPlayer";

interface LessonQuizModalProps {
  lesson: LessonItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LessonQuizModal({ lesson, open, onOpenChange }: LessonQuizModalProps) {
  const { isOnline, profile } = useSafeSteps();
  const [overrideLessonId, setOverrideLessonId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setOverrideLessonId(null);
    }
  }, [open, lesson?.id]);

  const targetId = overrideLessonId ?? lesson?.id ?? null;
  const activeLesson =
    (targetId ? profile.lessons.find((l) => l.id === targetId) : undefined) ?? lesson;

  if (!activeLesson) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge>{activeLesson.moduleTag}</Badge>
            <Badge variant="amber">+{activeLesson.xpReward} XP</Badge>
            {activeLesson.offlineReady && (
              <Badge variant="secondary">
                {!isOnline && <WifiOff className="h-3 w-3" />}
                Offline Ready
              </Badge>
            )}
          </div>
          <DialogTitle>{activeLesson.title}</DialogTitle>
          <DialogDescription>{activeLesson.shortDescription}</DialogDescription>
        </DialogHeader>

        <LessonPlayer
          key={activeLesson.id}
          lesson={activeLesson}
          onFinishClose={() => onOpenChange(false)}
          onSelectNextLesson={(nextId) => setOverrideLessonId(nextId)}
        />
      </DialogContent>
    </Dialog>
  );
}
