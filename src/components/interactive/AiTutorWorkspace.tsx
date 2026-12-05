"use client";

import React, { useState } from "react";
import {
  FileCheck2,
  Mic,
  Send,
  Volume2,
  AlertTriangle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { getSpeechLangCode } from "@/lib/i18n";
import { TUTOR_SAMPLE_PROMPTS } from "@/lib/rag/multilingual-kb";
import { speakText } from "@/lib/speech";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AiTutorWorkspaceProps {
  initialLessonTitle?: string;
  compact?: boolean;
}

export function AiTutorWorkspace({
  initialLessonTitle,
  compact = false,
}: AiTutorWorkspaceProps) {
  const t = useTranslations("aiTutor");
  const tLearning = useTranslations("learning");
  const {
    profile,
    ageGroup,
    accessibility,
    locale,
    tutorMessages,
    sendTutorMessage,
  } = useSafeSteps();

  const cfg = AGE_CONFIGS[ageGroup];
  const activeLesson =
    profile.lessons.find((l) => l.status === "current") ?? profile.lessons[0];

  const [lessonContext, setLessonContext] = useState(
    initialLessonTitle ?? activeLesson?.title ?? ""
  );
  const [draft, setDraft] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendTutorMessage(draft, lessonContext || undefined);
    setDraft("");
  };

  return (
    <div className="space-y-3">
      {/* Slim Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <select
          aria-label={t("contextLabel")}
          value={lessonContext}
          onChange={(e) => setLessonContext(e.target.value)}
          className="rounded-xl border border-input bg-background px-3 py-1.5 text-xs font-medium max-w-[230px]"
        >
          <option value="">{t("generalTopics")} ({cfg.label})</option>
          {profile.lessons.map((l) => (
            <option key={l.id} value={l.title}>
              {l.title}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <LanguageSelector variant="select" showIcon={false} />

          <Button
            type="button"
            variant={voiceActive ? "secondary" : "outline"}
            size="sm"
            onClick={() => setVoiceActive((v) => !v)}
          >
            <Mic className="h-3.5 w-3.5" />
            {t("voiceInput")}
          </Button>
        </div>
      </div>

      {/* Clean Chat Area */}
      <div
        className={`overflow-y-auto space-y-3 rounded-2xl border border-border bg-muted/25 p-4 ${
          compact ? "max-h-72" : "h-[380px]"
        }`}
      >
        {tutorMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed space-y-2 ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground"
                  : msg.unavailableNotice
                  ? "border border-eswas-coral/40 bg-eswas-coralTint/70 dark:border-accent/40 dark:bg-accent/15"
                  : "border border-border bg-card"
              }`}
            >
              {msg.unavailableNotice && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9b311b] dark:text-[#ffb4a2]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {t("verifiedSource")}
                </div>
              )}

              <p className="whitespace-pre-line">{msg.text}</p>

              {msg.sources && msg.sources.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {msg.sources.map((src) => (
                    <Badge key={src.chunkId} variant="outline" className="text-[10px]">
                      <FileCheck2 className="h-2.5 w-2.5 text-secondary" />
                      {src.sourceDoc}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
              <span>
                {msg.sender === "tutor" ? profile.mascotName : profile.learnerFirstName}
              </span>
              {msg.sender === "tutor" && (
                <button
                  type="button"
                  onClick={() =>
                    speakText(msg.text, undefined, getSpeechLangCode(accessibility.language))
                  }
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  <Volume2 className="h-3 w-3" /> {tLearning("readAloud")}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5">
        {(TUTOR_SAMPLE_PROMPTS[locale]?.[ageGroup] ?? profile.tutorSamplePrompts).map(
          (prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendTutorMessage(prompt, lessonContext || undefined)}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors text-left"
            >
              {prompt}
            </button>
          )
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t("placeholder")}
        />
        <Button type="submit" aria-label={t("send")}>
          <Send className="h-4 w-4" />
        </Button>
      </form>

      <p className="text-[11px] text-muted-foreground">{t("prototypeNotice")}</p>
    </div>
  );
}
