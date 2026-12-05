"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileCheck2,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  AlertTriangle,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { startWavRecording, WavRecorderSession } from "@/lib/audio-recorder";
import { TUTOR_SAMPLE_PROMPTS } from "@/lib/rag/multilingual-kb";
import { ragEngine } from "@/lib/rag/retriever";
import { speakTutorText, stopSpeaking } from "@/lib/speech";
import { SupportedLanguage } from "@/types/dashboard";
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
    isOnline,
    accessibility,
    locale,
    tutorMessages,
    isTutorResponding,
    sendTutorMessage,
  } = useSafeSteps();

  const cfg = AGE_CONFIGS[ageGroup];
  const activeLesson =
    profile.lessons.find((l) => l.status === "current") ?? profile.lessons[0];

  const [lessonContext, setLessonContext] = useState(
    initialLessonTitle ?? activeLesson?.title ?? ""
  );
  const [draft, setDraft] = useState("");
  const [autoSpeakReplies, setAutoSpeakReplies] = useState(true);
  const [hasabConfigured, setHasabConfigured] = useState(false);
  const [speakerName, setSpeakerName] = useState("Selam");
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const basePrompts =
    TUTOR_SAMPLE_PROMPTS[locale]?.[ageGroup] ?? profile.tutorSamplePrompts;
  const [localizedPrompts, setLocalizedPrompts] = useState<string[]>(basePrompts);
  const [localizedWelcomeText, setLocalizedWelcomeText] = useState<string | null>(
    null
  );

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recorderSessionRef = useRef<WavRecorderSession | null>(null);

  // Check whether server-side HASAB_API_KEY is configured
  useEffect(() => {
    let active = true;
    fetch("/api/hasab/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean; speakerName?: string } | null) => {
        if (!active || !data) return;
        setHasabConfigured(Boolean(data.configured));
        if (data.speakerName) setSpeakerName(data.speakerName);
      })
      .catch(() => {
        if (active) setHasabConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const firstWelcomeId =
    tutorMessages[0]?.id.startsWith("tutor-welcome-") ? tutorMessages[0].id : null;
  const firstWelcomeText = firstWelcomeId ? tutorMessages[0].text : null;

  // Translate welcome greeting + quick sample prompts when a non-English language is selected
  useEffect(() => {
    setLocalizedPrompts(basePrompts);
    setLocalizedWelcomeText(null);
    if (!isOnline || !hasabConfigured || accessibility.language === "English") {
      return;
    }

    const hasLocalizedStaticPrompts = Boolean(TUTOR_SAMPLE_PROMPTS[locale]?.[ageGroup]);
    const textsToTranslate = hasLocalizedStaticPrompts
      ? firstWelcomeText
        ? [firstWelcomeText]
        : []
      : firstWelcomeText
      ? [...basePrompts, firstWelcomeText]
      : basePrompts;

    if (textsToTranslate.length === 0) return;

    let cancelled = false;
    fetch("/api/hasab/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texts: textsToTranslate,
        sourceLanguage: "English",
        targetLanguage: accessibility.language,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { translations?: string[] } | null) => {
        if (cancelled || !data?.translations) return;
        if (hasLocalizedStaticPrompts) {
          if (firstWelcomeText && data.translations[0]) {
            setLocalizedWelcomeText(data.translations[0]);
          }
        } else {
          const promptCount = basePrompts.length;
          if (data.translations.length >= promptCount) {
            setLocalizedPrompts(data.translations.slice(0, promptCount));
          }
          if (firstWelcomeText && data.translations[promptCount]) {
            setLocalizedWelcomeText(data.translations[promptCount]);
          }
        }
      })
      .catch(() => {
        // Keep base prompts on translation failure
      });

    return () => {
      cancelled = true;
    };
  }, [
    accessibility.language,
    ageGroup,
    basePrompts,
    firstWelcomeId,
    firstWelcomeText,
    hasabConfigured,
    isOnline,
    locale,
  ]);

  // Keep chat scrolled to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [tutorMessages.length, isTutorResponding]);

  // Stop active recording & playback on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      recorderSessionRef.current?.cancel();
      recorderSessionRef.current = null;
    };
  }, []);

  const playMessageAudio = async (
    msgId: string,
    text: string,
    language?: SupportedLanguage
  ) => {
    if (speakingMsgId === msgId) {
      stopSpeaking();
      setSpeakingMsgId(null);
      return;
    }
    setSpeakingMsgId(msgId);
    await speakTutorText(text, {
      language: language ?? accessibility.language,
      isOnline,
      speakerName,
      onEnd: () => {
        setSpeakingMsgId((current) => (current === msgId ? null : current));
      },
    });
  };

  const dispatchMessage = async (text: string, shouldSpeakReply = false) => {
    const trimmed = text.trim();
    if (!trimmed || isTutorResponding) return;
    setVoiceNotice(null);
    const reply = await sendTutorMessage(trimmed, lessonContext || undefined);
    if (reply && shouldSpeakReply && accessibility.readAloudEnabled) {
      await playMessageAudio(reply.id, reply.text, reply.language);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || isTutorResponding) return;
    const text = draft;
    setDraft("");
    await dispatchMessage(text, false);
  };

  const handleCancelRecording = () => {
    recorderSessionRef.current?.cancel();
    recorderSessionRef.current = null;
    setIsRecording(false);
    setVoiceNotice(null);
  };

  const handleMicToggle = async () => {
    setVoiceNotice(null);

    if (isRecording && recorderSessionRef.current) {
      const session = recorderSessionRef.current;
      recorderSessionRef.current = null;
      setIsRecording(false);

      setIsTranscribing(true);
      try {
        const { blob, durationMs, peakLevel } = await session.stop();

        if (durationMs < 350) {
          setVoiceNotice(
            "Recording was too short. Click the mic, speak for at least 1 second, then click Stop & Send."
          );
          return;
        }
        if (peakLevel < 0.004) {
          setVoiceNotice(
            "No microphone sound was detected. Check that your microphone is unmuted and selected in browser permissions."
          );
          return;
        }

        const formData = new FormData();
        formData.append("audio", blob, "voice-query.wav");
        formData.append("language", accessibility.language);

        const res = await fetch("/api/hasab/stt", {
          method: "POST",
          body: formData,
        });
        const data = (await res.json()) as { text?: string; error?: string };

        if (!res.ok || !data.text) {
          setVoiceNotice(
            data.error || "Could not understand the recording. Please try speaking again."
          );
          return;
        }

        await dispatchMessage(data.text, autoSpeakReplies);
      } catch (err) {
        setVoiceNotice(
          err instanceof Error
            ? err.message
            : "Could not reach speech recognition. Please try again."
        );
      } finally {
        setIsTranscribing(false);
      }
      return;
    }

    if (!isOnline || !hasabConfigured) {
      setVoiceNotice(
        !isOnline
          ? "Voice input requires online mode. Switch online or type your question below."
          : "Hasab AI API key is not configured on the server yet—type your question below to use local demo mode."
      );
      return;
    }

    try {
      stopSpeaking();
      setSpeakingMsgId(null);
      recorderSessionRef.current = await startWavRecording();
      setIsRecording(true);
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "Microphone permission was denied. Please allow mic access or type below.";
      setVoiceNotice(msg);
    }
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
          <option value="">
            {t("generalTopics")} ({cfg.label})
          </option>
          {profile.lessons.map((l) => (
            <option key={l.id} value={l.title}>
              {l.title}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSelector variant="select" showIcon={false} />

          <Button
            type="button"
            variant={autoSpeakReplies ? "secondary" : "outline"}
            size="sm"
            onClick={() => {
              if (autoSpeakReplies) {
                stopSpeaking();
                setSpeakingMsgId(null);
              }
              setAutoSpeakReplies((v) => !v);
            }}
            title="Automatically read voice replies aloud"
          >
            {autoSpeakReplies ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            {autoSpeakReplies ? "Voice On" : "Voice Off"}
          </Button>
        </div>
      </div>

      {/* Clean Chat Area */}
      <div
        className={`overflow-y-auto space-y-3 rounded-2xl border border-border bg-muted/25 p-4 ${
          compact ? "max-h-72" : "h-[380px]"
        }`}
      >
        {tutorMessages.map((msg) => {
          const isSpeakingThis = speakingMsgId === msg.id;
          const displayText =
            msg.id.startsWith("tutor-welcome-") && localizedWelcomeText
              ? localizedWelcomeText
              : msg.text;
          const displayLang =
            msg.id.startsWith("tutor-welcome-") && localizedWelcomeText
              ? accessibility.language
              : msg.language;
          return (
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

                <p className="whitespace-pre-line">{displayText}</p>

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
                {msg.sender === "tutor" &&
                  (msg.sourceMode === "Hasab AI Multilingual" ||
                    Boolean(msg.id.startsWith("tutor-welcome-") && localizedWelcomeText)) && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-secondary font-medium">
                      <Sparkles className="h-2.5 w-2.5" />
                      {displayLang ?? accessibility.language}
                    </span>
                  )}
                {msg.sender === "tutor" && (
                  <button
                    type="button"
                    onClick={() => playMessageAudio(msg.id, displayText, displayLang)}
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    {isSpeakingThis ? (
                      <>
                        <VolumeX className="h-3 w-3" /> Stop
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3 w-3" /> {tLearning("readAloud")}
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {(isTutorResponding || isTranscribing) && (
          <div className="flex items-start">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
              {isTranscribing
                ? `Listening in ${accessibility.language}...`
                : `${profile.mascotName} is preparing a ${accessibility.language} reply...`}
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {isRecording && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-destructive">
            <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
            Recording in {accessibility.language}… Speak now, then click Stop &amp; Send.
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={handleCancelRecording}
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              variant="destructive"
              onClick={handleMicToggle}
            >
              <MicOff className="h-3.5 w-3.5" />
              Stop &amp; Send
            </Button>
          </div>
        </div>
      )}

      {voiceNotice && (
        <div className="flex items-start gap-2 rounded-xl border border-eswas-coral/40 bg-eswas-coralTint/60 dark:border-accent/40 dark:bg-accent/15 px-3 py-2 text-xs text-foreground">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#9b311b] dark:text-[#ffb4a2]" />
          <span>{voiceNotice}</span>
        </div>
      )}

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5">
        {localizedPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isTutorResponding || isTranscribing}
            onClick={() => dispatchMessage(prompt, false)}
            className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors text-left disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Button
          type="button"
          variant={isRecording ? "destructive" : "outline"}
          onClick={handleMicToggle}
          disabled={isTutorResponding || isTranscribing}
          aria-label={isRecording ? "Stop recording" : t("voiceInput")}
          title={
            isRecording
              ? "Click to stop and send"
              : `${t("voiceInput")} (${accessibility.language})`
          }
        >
          {isRecording ? (
            <MicOff className="h-4 w-4 animate-pulse" />
          ) : (
            <Mic className="h-4 w-4" />
          )}
        </Button>

        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={isTutorResponding || isTranscribing}
          placeholder={
            isRecording
              ? `Recording in ${accessibility.language}... click Stop & Send`
              : t("placeholder")
          }
        />

        <Button
          type="submit"
          aria-label={t("send")}
          disabled={!draft.trim() || isTutorResponding || isTranscribing}
        >
          {isTutorResponding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </form>

      <p className="text-[11px] text-muted-foreground">
        {hasabConfigured && isOnline
          ? `Hasab AI multilingual translation & voice active (${accessibility.language}) • Grounded in verified እሷስ curriculum • Not a therapist or emergency service.`
          : ragEngine.isLocalOfflineModelIntegrated
          ? "Local offline RAG active."
          : isOnline
          ? t("prototypeNotice")
          : "Simulated offline knowledge preview • Private to your profile."}
      </p>
    </div>
  );
}
