"use client";

import React, { useState } from "react";
import { Bot, Mic, RotateCcw, Send, Wifi, WifiOff, Info } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AnimatedAiCompanion } from "@/components/dashboard/Illustrations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AiTutorPage() {
  const {
    profile,
    ageGroup,
    isOnline,
    toggleOnlineMode,
    tutorMessages,
    sendTutorMessage,
    resetTutorChat,
  } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const [input, setInput] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendTutorMessage(input);
    setInput("");
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Meet Your Learning Companion
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Age-adapted educational companion ({cfg.label} • {cfg.ageRange}) with offline RAG
            preview.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={toggleOnlineMode}>
            {isOnline ? (
              <>
                <Wifi className="h-4 w-4 text-teal-600" /> Online Mode
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-amber-500" /> Offline RAG Mode
              </>
            )}
          </Button>
          <Button variant="ghost" size="sm" onClick={resetTutorChat}>
            <RotateCcw className="h-4 w-4" /> New Chat
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-4">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
            <AnimatedAiCompanion ageGroup={ageGroup} />
            <div>
              <Badge variant="secondary" className="mb-2">
                <Bot className="h-3 w-3" /> {profile.mascotName}
              </Badge>
              <h3 className="font-display text-lg font-bold">
                Tailored for {cfg.label}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                {profile.tutorRoleDescription}
              </p>
            </div>

            <div className="w-full rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-3 text-left text-[11px] text-amber-900 dark:text-amber-200 flex gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Demo disclaimer: Responses are generated locally as realistic educational previews
                and do not replace professional counseling or emergency services.
              </span>
            </div>

            <div className="w-full space-y-2 text-left pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Suggested Questions
              </p>
              {profile.tutorSamplePrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendTutorMessage(p)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-left text-xs font-medium hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-8 flex flex-col h-[580px]">
          <CardHeader className="border-b border-border/70 pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Conversation with {profile.mascotName}</CardTitle>
                <CardDescription>
                  {isOnline
                    ? "Demo online mode active • Local fallback ready"
                    : "Offline RAG mode active • Using cached curriculum knowledge"}
                </CardDescription>
              </div>
              <Button
                type="button"
                variant={voiceActive ? "secondary" : "outline"}
                size="sm"
                onClick={() => setVoiceActive((v) => !v)}
              >
                <Mic className="h-4 w-4" />
                {voiceActive ? "Voice Preview On" : "Voice Input"}
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-5 space-y-3">
            {voiceActive && (
              <div className="rounded-xl border border-teal-200 bg-teal-50 dark:border-teal-500/30 dark:bg-teal-950/30 px-3.5 py-2 text-xs text-teal-900 dark:text-teal-200">
                Simulated voice capture enabled — type or pick a suggested prompt to test a
                response.
              </div>
            )}

            {tutorMessages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-muted/40 text-foreground"
                  }`}
                >
                  {m.text}
                </div>
                <span className="mt-1 text-[11px] text-muted-foreground">
                  {m.sender === "tutor"
                    ? `${profile.mascotName} • ${m.sourceMode}`
                    : `${profile.learnerFirstName} • ${m.timestamp}`}
                </span>
              </div>
            ))}
          </CardContent>

          <form
            onSubmit={handleSubmit}
            className="border-t border-border/70 p-4 flex items-center gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask ${profile.mascotName} a question...`}
            />
            <Button type="submit">
              <Send className="h-4 w-4" />
              Send
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
