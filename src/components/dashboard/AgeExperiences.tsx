"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Play,
  Sparkles,
  Volume2,
  MessageCircle,
  Scale,
  LifeBuoy,
  ArrowRight,
  Award,
  Heart,
  MessageSquareText,
  Users,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Hand,
  Lightbulb,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { speakText } from "@/lib/speech";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  AnimatedAiCompanion,
  LessonIllustration,
  MascotIllustration,
  ProgressRing,
} from "./Illustrations";
import { LearningPathPreview } from "./LearningPathPreview";
import { LessonQuizModal } from "@/components/interactive/LessonQuizModal";
import { AiTutorWorkspace } from "@/components/interactive/AiTutorWorkspace";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/* -------------------------------------------------------------------------- */
/* Reusable Interactive GBV Myth vs. Reality Card                             */
/* -------------------------------------------------------------------------- */
function MythVsRealityCard({
  statement,
  isFact,
  explanation,
  mature = false,
}: {
  statement: string;
  isFact: boolean;
  explanation: string;
  mature?: boolean;
}) {
  const [picked, setPicked] = useState<null | "myth" | "fact">(null);
  const isCorrect =
    picked !== null && ((picked === "fact" && isFact) || (picked === "myth" && !isFact));

  return (
    <Card className={mature ? "rounded-xl shadow-soft" : "rounded-2xl shadow-soft"}>
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            Quick GBV Awareness Check
          </span>
          {picked && (
            <Badge variant={isCorrect ? "success" : "amber"} className="text-[10px]">
              {isFact ? "Reality" : "Myth"}
            </Badge>
          )}
        </div>

        <p className="text-sm font-medium leading-snug text-foreground">
          &ldquo;{statement}&rdquo;
        </p>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            size="sm"
            variant={picked === "myth" ? (isFact ? "destructive" : "secondary") : "outline"}
            onClick={() => setPicked("myth")}
          >
            Myth
          </Button>
          <Button
            type="button"
            size="sm"
            variant={picked === "fact" ? (isFact ? "secondary" : "destructive") : "outline"}
            onClick={() => setPicked("fact")}
          >
            Reality
          </Button>
        </div>

        {picked && (
          <p className="rounded-xl bg-muted/50 p-3 text-xs text-foreground/90 leading-relaxed">
            {explanation}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. CHILDREN (5-10): Premium Storybook Body-Safety & Respect Experience     */
/* -------------------------------------------------------------------------- */
const SAFE_HELPERS = [
  { label: "Parent", tip: "You can always tell Mom or Dad if anything feels scary." },
  { label: "Grandparent", tip: "Grandparents love keeping you safe and listening." },
  { label: "Teacher", tip: "Teachers at school are safe grown-ups who help." },
  { label: "Aunt / Uncle", tip: "Trusted family members help when you speak up." },
  { label: "Safe Adult", tip: "Keep telling safe adults until someone listens!" },
];

export function ChildOverview() {
  const { profile } = useSafeSteps();
  const [lessonOpen, setLessonOpen] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [selectedHelper, setSelectedHelper] = useState<number>(0);

  const activeStory =
    profile.lessons.find((l) => l.status === "current") ?? profile.lessons[0];
  const overallPct = Math.round(
    profile.lessons.reduce((sum, l) => sum + l.progressPercent, 0) /
      Math.max(1, profile.lessons.length)
  );

  return (
    <div className="space-y-6">
      {/* Storybook Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-indigo-600 via-violet-600 to-teal-500 p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3.5 text-center sm:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {profile.xpTotal} Stars • {profile.streakDays}-Day Streak
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Hi {profile.learnerFirstName}! Your Body &amp; Safety Adventure
            </h2>
            <p className="text-sm sm:text-base text-white/90">
              Learn respect, safe boundaries, and who your trusted grown-up helpers are with{" "}
              <strong>{profile.mascotName}</strong>.
            </p>

            <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
              <Button
                variant="amber"
                size="lg"
                className="rounded-2xl font-bold shadow-[0_4px_0_0_#d97706] hover:-translate-y-0.5 transition-transform"
                onClick={() => setLessonOpen(true)}
              >
                <Play className="h-4 w-4 fill-current" />
                Play: {activeStory.title}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl bg-white/15 border-white/30 text-white hover:bg-white/25"
                onClick={() =>
                  speakText(`Hi ${profile.learnerFirstName}! ${profile.mascotGreeting}`)
                }
              >
                <Volume2 className="h-4 w-4" />
                Listen
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label="Stories" />
            <MascotIllustration ageGroup="child" />
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <LearningPathPreview compact />
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* Interactive 5-Finger Safe Helpers Game */}
          <Card className="rounded-3xl border-2 border-amber-200/80 dark:border-amber-500/30 shadow-soft">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold flex items-center gap-2">
                  <Hand className="h-4 w-4 text-amber-500" />
                  My 5 Safe Helpers
                </h3>
                <span className="text-[11px] text-muted-foreground">Tap each finger</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {SAFE_HELPERS.map((helper, idx) => (
                  <button
                    key={helper.label}
                    type="button"
                    onClick={() => {
                      setSelectedHelper(idx);
                      speakText(`${helper.label}. ${helper.tip}`);
                    }}
                    className={`rounded-2xl px-3 py-1.5 text-xs font-bold transition-all ${
                      selectedHelper === idx
                        ? "bg-primary text-primary-foreground shadow-sm scale-105"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {idx + 1}. {helper.label}
                  </button>
                ))}
              </div>

              <p className="rounded-2xl bg-amber-50/70 dark:bg-amber-500/10 p-3 text-xs text-foreground">
                {SAFE_HELPERS[selectedHelper]?.tip}
              </p>
            </CardContent>
          </Card>

          {/* Lumi Voice & Story Helper */}
          <Card className="rounded-3xl border-2 border-teal-200/80 dark:border-teal-500/30 shadow-card">
            <CardContent className="p-5 flex items-center gap-4">
              <AnimatedAiCompanion ageGroup="child" />
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-teal-600">
                  Friendly Guide
                </p>
                <h3 className="font-display text-lg font-bold">Ask {profile.mascotName}</h3>
                <p className="text-xs text-muted-foreground">
                  Simple answers about body autonomy &amp; safe secrets.
                </p>
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-xl"
                  onClick={() => setTutorOpen(true)}
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat with {profile.mascotName}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Star Stickers */}
          <Card className="rounded-3xl shadow-soft">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-500" />
                  My Star Stickers
                </h3>
                <span className="text-xs font-semibold text-muted-foreground">
                  {profile.badges.filter((b) => b.earned).length}/{profile.badges.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.badges.map((b) => (
                  <span
                    key={b.id}
                    className={`rounded-2xl px-3 py-1.5 text-xs font-semibold border ${
                      b.earned
                        ? "border-amber-300 bg-amber-100/80 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200"
                        : "border-border bg-muted/40 text-muted-foreground"
                    }`}
                  >
                    {b.earned ? "★ " : ""}
                    {b.title}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <LessonQuizModal
        lesson={activeStory}
        open={lessonOpen}
        onOpenChange={setLessonOpen}
      />

      <Dialog open={tutorOpen} onOpenChange={setTutorOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Chat with {profile.mascotName}</DialogTitle>
            <DialogDescription>Friendly safety answers for ages 5–10.</DialogDescription>
          </DialogHeader>
          <AiTutorWorkspace compact />
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. TEENAGERS (11-17): Premium GBV & Respect Prevention Workspace           */
/* -------------------------------------------------------------------------- */
export function TeenOverview() {
  const { profile, togglePostReaction } = useSafeSteps();
  const [lessonOpen, setLessonOpen] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [rightTab, setRightTab] = useState<"sms" | "community" | "badges">("sms");

  const currentLesson =
    profile.lessons.find((l) => l.status === "current") ??
    profile.lessons[profile.lessons.length - 1];
  const overallPct = Math.round(
    profile.lessons.reduce((sum, l) => sum + l.progressPercent, 0) /
      Math.max(1, profile.lessons.length)
  );
  const topPost = profile.communityPosts.find((p) => p.moderationStatus === "approved");

  return (
    <div className="space-y-6">
      {/* Sleek Premium Hero with Mastery Ring */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-950 via-indigo-800 to-teal-700 p-6 sm:p-7 text-white shadow-xl"
      >
        <div className="pointer-events-none absolute -right-10 -bottom-16 h-56 w-56 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-300" />
                GBV Prevention &amp; Healthy Boundaries
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-300/30 px-3 py-1 text-amber-200">
                <Flame className="h-3.5 w-3.5 text-amber-300" />
                {profile.streakDays}-day streak
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {profile.xpTotal} XP • Level {profile.level}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Your journey toward knowledge and safety starts here.
            </h2>

            <div className="max-w-xs space-y-1">
              <div className="flex justify-between text-[11px] text-white/80">
                <span>Daily Goal</span>
                <span>
                  {profile.dailyCompletedMinutes}/{profile.dailyGoalMinutes} min
                </span>
              </div>
              <Progress
                value={Math.round(
                  (profile.dailyCompletedMinutes / profile.dailyGoalMinutes) * 100
                )}
                className="h-2 bg-white/20"
                indicatorClassName="bg-amber-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label="Mastery" />
            <div className="hidden sm:block">
              <MascotIllustration ageGroup="teen" />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-primary/20 shadow-card overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary via-violet-500 to-secondary" />
            <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <LessonIllustration type={currentLesson.illustrationType} />
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge>Continue • {currentLesson.moduleTag}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {currentLesson.durationMinutes} min • +{currentLesson.xpReward} XP
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold">{currentLesson.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentLesson.shortDescription}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <Button
                    className="shadow-[0_3px_0_0_rgba(67,56,202,0.45)]"
                    onClick={() => setLessonOpen(true)}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Continue Learning
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/lessons/${currentLesson.id}`}>Open Full Lesson</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <LearningPathPreview compact />
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* AI Companion Card */}
          <Card className="border-teal-200/80 dark:border-teal-500/25 shadow-card bg-gradient-to-br from-card to-teal-50/40 dark:to-teal-950/15">
            <CardContent className="p-5 flex items-center gap-4">
              <AnimatedAiCompanion ageGroup="teen" />
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-teal-600">
                  Private &amp; Judgment-Free
                </p>
                <h3 className="font-display text-lg font-bold leading-tight">
                  Meet Your Learning Companion
                </h3>
                <p className="text-xs text-muted-foreground">
                  Ask {profile.mascotName} about consent, online coercion, or helping a friend.
                </p>
                <div className="flex gap-2 pt-0.5">
                  <Button size="sm" onClick={() => setTutorOpen(true)}>
                    <MessageCircle className="h-4 w-4" /> Start Chat
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/ai-tutor">Full View</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interactive GBV Myth vs Reality Card */}
          <MythVsRealityCard
            statement="If someone stays silent or doesn't fight back, it counts as consent."
            isFact={false}
            explanation="Myth! Consent must be freely and clearly given. Silence, fear, or hesitation is never consent—and anyone can change their mind anytime."
          />

          {/* Unified Engagement Card */}
          <Card className="shadow-soft">
            <CardContent className="p-5 space-y-4">
              <div className="grid grid-cols-3 rounded-xl bg-muted p-1 gap-1">
                {(
                  [
                    { id: "sms", label: "Daily SMS", icon: MessageSquareText },
                    { id: "community", label: "Peer Space", icon: Users },
                    { id: "badges", label: "Badges", icon: Award },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRightTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        rightTab === tab.id
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {rightTab === "sms" && (
                <div className="space-y-3">
                  <p className="rounded-xl bg-muted/40 p-3.5 text-xs leading-relaxed">
                    &ldquo;{profile.dailySms.message}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {profile.dailySms.language} • {profile.dailySms.deliveryTime}
                    </span>
                    <Link href="/daily-sms" className="font-semibold text-primary hover:underline">
                      SMS Settings →
                    </Link>
                  </div>
                </div>
              )}

              {rightTab === "community" && topPost && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-muted/40 p-3.5 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{topPost.anonymousAuthor}</span>
                      <Badge className="text-[10px]">{topPost.category}</Badge>
                    </div>
                    <p className="text-xs text-foreground/85 line-clamp-2">{topPost.content}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => togglePostReaction(topPost.id)}
                      className={`inline-flex items-center gap-1 ${
                        topPost.userReacted ? "text-rose-600 font-semibold" : "text-muted-foreground"
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${topPost.userReacted ? "fill-current" : ""}`} />
                      {topPost.reactions}
                    </button>
                    <Link href="/community" className="font-semibold text-primary hover:underline">
                      Visit Community →
                    </Link>
                  </div>
                </div>
              )}

              {rightTab === "badges" && (
                <div className="flex flex-wrap gap-2">
                  {profile.badges.map((b) => (
                    <span
                      key={b.id}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                        b.earned
                          ? "border-amber-200 bg-amber-50 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {b.earned ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-500" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      {b.title}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-teal-50/50 dark:bg-teal-950/15 border-teal-200/80">
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-medium">
                <LifeBuoy className="h-4 w-4 text-teal-600 shrink-0" />
                <span>Discreet help &amp; verified support guidance</span>
              </div>
              <Button size="sm" variant="secondary" asChild>
                <Link href="/help-support">Open</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <LessonQuizModal
        lesson={currentLesson}
        open={lessonOpen}
        onOpenChange={setLessonOpen}
      />

      <Dialog open={tutorOpen} onOpenChange={setTutorOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chat with {profile.mascotName}</DialogTitle>
            <DialogDescription>Private teen learning companion</DialogDescription>
          </DialogHeader>
          <AiTutorWorkspace compact />
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ADULTS (18+): Premium GBV Awareness, Legal Rights & Advocacy Workspace  */
/* -------------------------------------------------------------------------- */
export function AdultOverview() {
  const { profile } = useSafeSteps();
  const [lessonOpen, setLessonOpen] = useState(false);

  const currentLesson =
    profile.lessons.find((l) => l.status === "current") ??
    profile.lessons[profile.lessons.length - 1];
  const completed = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    profile.lessons.reduce((sum, l) => sum + l.progressPercent, 0) /
      Math.max(1, profile.lessons.length)
  );

  return (
    <div className="space-y-6">
      {/* Executive GBV Prevention & Legal Literacy Hero */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-r from-slate-950 via-indigo-950 to-teal-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="pointer-events-none absolute right-0 top-0 h-48 w-72 bg-teal-400/10 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-teal-300">
              <ShieldCheck className="h-4 w-4" />
              GBV Prevention, Ethiopian Law &amp; Community Advocacy
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Your journey toward knowledge and safety starts here.
            </h2>
            <p className="text-sm text-slate-300">
              {completed} of {profile.lessons.length} modules completed • {profile.streakDays}-day
              consistency
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label="Mastery" />
            <Button variant="secondary" size="lg" asChild className="rounded-xl">
              <Link href="/rights-laws">
                <Scale className="h-4 w-4" />
                Rights &amp; Laws
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Compact GBV Recognition Pillars Strip */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Physical & Sexual", desc: "Criminal Code Art. 564 protections" },
          { title: "Psychological", desc: "Intimidation, isolation & verbal harm" },
          { title: "Economic Control", desc: "Withholding income or blocking work" },
          { title: "Harmful Practices", desc: "Early marriage & FGM prohibited by law" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-border/80 bg-card p-3.5 shadow-sm"
          >
            <p className="text-xs font-bold text-foreground">{item.title}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <Card className="rounded-xl shadow-card overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-indigo-700 to-teal-600" />
            <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <LessonIllustration type={currentLesson.illustrationType} />
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{currentLesson.moduleTag}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {currentLesson.durationMinutes} min • {currentLesson.progressPercent}%
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">{currentLesson.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {currentLesson.shortDescription}
                  </p>
                </div>
                <Progress value={currentLesson.progressPercent} className="h-2" />
                <div className="flex items-center gap-2.5">
                  <Button onClick={() => setLessonOpen(true)} className="rounded-xl">
                    Continue Module
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" asChild className="rounded-xl">
                    <Link href="/learning-path">Full Curriculum</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <LearningPathPreview compact />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <MythVsRealityCard
            mature
            statement="Withholding a partner's wages or forbidding employment is a recognized form of gender-based violence."
            isFact
            explanation="Reality: Economic abuse restricts financial autonomy and traps individuals in unsafe situations—making economic empowerment essential to GBV prevention."
          />

          <Card className="rounded-xl shadow-soft">
            <CardContent className="p-5 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Support &amp; Advocacy Tools
              </p>
              <div className="space-y-2.5">
                {[
                  {
                    href: "/ai-tutor",
                    title: `Ask ${profile.mascotName} (Legal & Referral Guide)`,
                    sub: "Ethiopian rights & survivor-centered listening",
                    icon: MessageCircle,
                  },
                  {
                    href: "/daily-sms",
                    title: `Daily Rights Brief (${profile.dailySms.language})`,
                    sub: profile.dailySms.title,
                    icon: MessageSquareText,
                  },
                  {
                    href: "/community",
                    title: "Moderated Prevention Forum",
                    sub: `${profile.events.length} active community campaigns`,
                    icon: Users,
                  },
                  {
                    href: "/help-support",
                    title: "One-Stop Center & Verified Support",
                    sub: "Discreet referral guidance",
                    icon: LifeBuoy,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/80 p-3 hover:border-primary/40 hover:bg-muted/50 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{item.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{item.sub}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <LessonQuizModal
        lesson={currentLesson}
        open={lessonOpen}
        onOpenChange={setLessonOpen}
      />
    </div>
  );
}
