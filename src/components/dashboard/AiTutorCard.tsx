"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  MessageCircle,
  Mic,
  Send,
  Wifi,
  WifiOff,
  ArrowUpRight,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AnimatedAiCompanion } from "./Illustrations";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function AiTutorCard() {
  const { profile, ageGroup, isOnline, tutorMessages, sendTutorMessage } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const [chatOpen, setChatOpen] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState(false);
  const [draft, setDraft] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendTutorMessage(draft);
    setDraft("");
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.15 }}
      >
        <Card className="relative overflow-hidden border-teal-200/80 dark:border-teal-500/25 bg-gradient-to-br from-card via-card to-teal-50/50 dark:to-teal-950/20 shadow-card">
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <AnimatedAiCompanion ageGroup={ageGroup} />

              <div className="flex-1 space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">
                    <Bot className="h-3 w-3" />
                    {profile.mascotName} • {cfg.label} Mode
                  </Badge>
                  <Badge variant={isOnline ? "success" : "amber"}>
                    {isOnline ? (
                      <>
                        <Wifi className="h-3 w-3" />
                        Online + Offline RAG Ready
                      </>
                    ) : (
                      <>
                        <WifiOff className="h-3 w-3" />
                        Offline RAG Active
                      </>
                    )}
                  </Badge>
                </div>

                <h3 className="font-display text-xl font-bold text-foreground">
                  Meet Your Learning Companion
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ask questions, explore new ideas, and learn at your own pace.{" "}
                  <span className="text-foreground/80 font-medium">
                    {profile.tutorRoleDescription}
                  </span>
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Button onClick={() => setChatOpen(true)}>
                    <MessageCircle className="h-4 w-4" />
                    Start Conversation
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setVoiceFeedback(true);
                      setChatOpen(true);
                    }}
                    title="Simulated voice interaction preview"
                  >
                    <Mic className="h-4 w-4 text-teal-600" />
                    Voice Mode
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/ai-tutor">
                      Text Chat Workspace
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Inline Companion Dialog */}
      <Dialog open={chatOpen} onOpenChange={setChatOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">
                {profile.mascotName} • {cfg.label} ({cfg.ageRange})
              </Badge>
              <Badge variant="outline">
                {isOnline ? "Online Demo Preview" : "Offline RAG Demo Preview"}
              </Badge>
            </div>
            <DialogTitle>Meet Your Learning Companion</DialogTitle>
            <DialogDescription>
              Simulated educational responses tailored to {cfg.label.toLowerCase()}. Not a real
              clinical or emergency service.
            </DialogDescription>
          </DialogHeader>

          {voiceFeedback && (
            <div className="rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs text-teal-900 dark:border-teal-500/30 dark:bg-teal-950/40 dark:text-teal-200">
              Voice input simulation active — tap a suggested question below or type your prompt.
            </div>
          )}

          <div className="max-h-72 overflow-y-auto space-y-2.5 rounded-xl border border-border bg-muted/30 p-3">
            {tutorMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-foreground"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 text-[10px] text-muted-foreground">
                  {msg.sender === "tutor" ? `${profile.mascotName} • ${msg.sourceMode}` : "You"}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {profile.tutorSamplePrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendTutorMessage(prompt)}
                className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground hover:border-primary hover:text-primary transition-colors text-left"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Ask ${profile.mascotName} a question...`}
            />
            <Button type="submit">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
