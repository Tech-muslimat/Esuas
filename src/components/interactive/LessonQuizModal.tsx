"use client";

import React from "react";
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
  const { isOnline } = useSafeSteps();

  if (!lesson) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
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

        <LessonPlayer key={lesson.id} lesson={lesson} onFinishClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
