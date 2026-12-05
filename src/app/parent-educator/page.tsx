"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  KeyRound,
  CheckCircle2,
  Flame,
  HeartHandshake,
  LifeBuoy,
  Sun,
  Star,
  Trees,
  Cat,
  MessageSquareHeart,
  XCircle,
  Plus,
  Users,
  Play,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { CHILD_PATH_META } from "@/data/child-paths";
import { AGE_CONFIGS } from "@/lib/age-config";
import { getFamilyClubMessages } from "@/lib/i18n";
import {
  AgeGroup,
  ChildAgeBand,
  ChildAvatarId,
  ChildLearningPath,
  SupportedLanguage,
} from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const AVATAR_OPTIONS: {
  id: ChildAvatarId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "sun", label: "Sun", icon: Sun },
  { id: "lion", label: "Lion", icon: Cat },
  { id: "star", label: "Star", icon: Star },
  { id: "tree", label: "Tree", icon: Trees },
];

export default function ParentEducatorPage() {
  const router = useRouter();
  const {
    parentEducator,
    updateParentEducator,
    updateFamilyProfile,
    familyMissions,
    toggleMissionComplete,
    safetyAlerts,
    acknowledgeSafetyAlert,
    accessibility,
    updateAccessibility,
    managedChildren,
    activeChild,
    selectActiveChild,
    addManagedChild,
    setChildLearningPath,
    getChildCompletionSummary,
    enterLearningPath,
  } = useSafeSteps();

  const fc = getFamilyClubMessages(accessibility.language);

  const [nickname, setNickname] = useState(parentEducator.familyNickname);
  const [avatarId, setAvatarId] = useState<ChildAvatarId>(parentEducator.childAvatarId);
  const [ageBand, setAgeBand] = useState<ChildAgeBand>(parentEducator.childAgeBand);
  const [familyPin, setFamilyPin] = useState(parentEducator.agePasscodes.child);
  const [familySaved, setFamilySaved] = useState(false);

  const [showAddChild, setShowAddChild] = useState(false);
  const [newChildNickname, setNewChildNickname] = useState("");
  const [newChildAge, setNewChildAge] = useState("7");
  const [newChildPath, setNewChildPath] = useState<ChildLearningPath | "">("");
  const [newChildAvatar, setNewChildAvatar] = useState<ChildAvatarId>("star");
  const [addChildError, setAddChildError] = useState<string | null>(null);

  const [passcodes, setPasscodes] = useState<Record<AgeGroup, string>>(
    parentEducator.agePasscodes
  );
  const [passcodeSaved, setPasscodeSaved] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const primaryChild = activeChild ?? managedChildren[0] ?? null;
  const primarySummary = primaryChild
    ? getChildCompletionSummary(primaryChild.id)
    : { completed: 0, total: 4, percent: 0 };
  const childCompleted = primarySummary.completed;
  const childPct = primarySummary.percent;

  const activeAlerts = safetyAlerts.filter((a) => !a.acknowledged);

  const handleAddChildSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddChildError(null);
    const trimmed = newChildNickname.trim();
    const ageNum = Number(newChildAge);
    if (!trimmed) {
      setAddChildError("Please enter your child's name or nickname.");
      return;
    }
    if (Number.isNaN(ageNum) || ageNum < 5 || ageNum > 10) {
      setAddChildError("Little Learners age must be between 5 and 10.");
      return;
    }
    if (!newChildPath) {
      setAddChildError("Please select Girls' Learning Path or Boys' Learning Path.");
      return;
    }
    addManagedChild({
      nickname: trimmed,
      age: ageNum,
      learningPath: newChildPath,
      avatarId: newChildAvatar,
    });
    setNewChildNickname("");
    setNewChildAge("7");
    setNewChildPath("");
    setShowAddChild(false);
  };

  const handleOpenChildView = (childId: string) => {
    selectActiveChild(childId);
    enterLearningPath("child");
    router.push("/dashboard");
  };

  const handleSaveFamily = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(familyPin.trim())) return;
    updateFamilyProfile({
      familyNickname: nickname,
      childAvatarId: avatarId,
      childAgeBand: ageBand,
      childPin: familyPin.trim(),
    });
    setPasscodes((p) => ({ ...p, child: familyPin.trim() }));
    setFamilySaved(true);
    setTimeout(() => setFamilySaved(false), 2500);
  };

  const handleSavePasscodes = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: Record<AgeGroup, string> = {
      child: passcodes.child.trim(),
      teen: passcodes.teen.trim(),
      adult: passcodes.adult.trim(),
    };
    if (cleaned.child.length < 4 || cleaned.teen.length < 4 || cleaned.adult.length < 4) return;
    updateParentEducator({
      agePasscodes: cleaned,
      guardianPasscode: cleaned.adult,
    });
    setPasscodeSaved(true);
    setTimeout(() => setPasscodeSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-10">
      {/* Header + Language Switch + Need Help */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {fc.appName} — Parent &amp; Educator View
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {fc.translationStatus}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["Afaan Oromoo", "Amharic", "English"] as SupportedLanguage[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => updateAccessibility({ language: lang })}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                accessibility.language === lang
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {lang}
            </button>
          ))}
          <Button variant="outline" size="sm" onClick={() => setHelpOpen(true)}>
            <LifeBuoy className="h-4 w-4 text-secondary" />
            {fc.parent.needHelp}
          </Button>
        </div>
      </div>

      {/* Privacy Guarantee */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-secondary/25 dark:border-secondary/30 bg-eswas-tealTint/60 dark:bg-secondary/15 px-4 py-3 text-xs">
        <span className="inline-flex items-center gap-2 text-eswas-ink dark:text-[#a7f3f8]">
          <Lock className="h-4 w-4 text-secondary shrink-0" />
          Nickname &amp; avatar only. Private teen/adult chats and reflections are never visible here.
        </span>
        <Badge variant="amber">
          <Flame className="h-3 w-3" />
          {fc.child.streakLabel}: {parentEducator.familyStreakWeeks} weeks
        </Badge>
      </div>

      {/* Rule-Based Gentle Coaching Prompts (Zero AI) */}
      {activeAlerts.length > 0 && (
        <Card className="border-eswas-coral/40 dark:border-accent/40 bg-eswas-coralTint/55 dark:bg-accent/15">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <MessageSquareHeart className="h-4 w-4 text-eswas-coral" />
              {fc.parent.gentlePromptTitle} (Rule-Based)
            </CardTitle>
            <CardDescription>
              Triggered privately when a child pauses on a key safety topic—never stored publicly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-xl border border-eswas-coral/30 bg-card p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{alert.title}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => acknowledgeSafetyAlert(alert.id)}
                  >
                    Got it
                  </Button>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {alert.tip}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Child Progress + Family Setup */}
      <div className="grid gap-6 md:grid-cols-2 items-start">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{fc.familySetup.title}</CardTitle>
            <CardDescription>{fc.familySetup.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveFamily} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">
                    {fc.familySetup.nicknameLabel}
                  </label>
                  <Input
                    maxLength={24}
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Nickname only"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">
                    {fc.familySetup.pinLabel}
                  </label>
                  <Input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={familyPin}
                    onChange={(e) =>
                      setFamilyPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="4 digits"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground">
                  {fc.familySetup.ageBandLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["5-7", "8-10"] as ChildAgeBand[]).map((band) => (
                    <button
                      key={band}
                      type="button"
                      onClick={() => setAgeBand(band)}
                      className={`rounded-xl border py-2 text-xs font-semibold ${
                        ageBand === band
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:bg-muted"
                      }`}
                    >
                      Ages {band}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground">
                  {fc.familySetup.avatarLabel}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {AVATAR_OPTIONS.map((av) => {
                    const Icon = av.icon;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setAvatarId(av.id)}
                        className={`flex flex-col items-center gap-1 rounded-xl border py-2 text-xs font-medium ${
                          avatarId === av.id
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:bg-muted"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {av.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button type="submit" size="sm" disabled={!/^\d{4}$/.test(familyPin.trim())}>
                  {fc.familySetup.saveButton}
                </Button>
                {familySaved && (
                  <span className="inline-flex items-center gap-1 text-xs text-secondary">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                  </span>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2.5">
              <CardTitle className="text-base">
                Child Progress ({primaryChild?.nickname ?? parentEducator.familyNickname} • Ages{" "}
                {primaryChild?.age ?? parentEducator.childAgeBand})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  {childCompleted} of {primarySummary.total} lessons completed
                </span>
                <span>{childPct}%</span>
              </div>
              <Progress value={childPct} />
              <div className="flex items-center justify-between pt-2 border-t border-border/60">
                <span className="text-xs font-medium">Child Access Enabled</span>
                <Switch
                  checked={parentEducator.childAccessEnabled}
                  onCheckedChange={(checked) =>
                    updateParentEducator({ childAccessEnabled: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-primary" />
                Age-Group Entry Passcodes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSavePasscodes} className="space-y-3">
                <div className="grid gap-2 grid-cols-3">
                  {(["child", "teen", "adult"] as AgeGroup[]).map((group) => (
                    <div key={group} className="space-y-1">
                      <label className="text-[11px] font-semibold text-muted-foreground">
                        {AGE_CONFIGS[group].label}
                      </label>
                      <Input
                        type="text"
                        inputMode="numeric"
                        minLength={4}
                        value={passcodes[group]}
                        onChange={(e) =>
                          setPasscodes((prev) => ({ ...prev, [group]: e.target.value }))
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Button type="submit" size="sm" variant="outline">
                    Update PINs
                  </Button>
                  {passcodeSaved && (
                    <span className="text-xs text-secondary">Saved</span>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Children & Learning Paths */}
      <Card className="border-primary/20">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 pb-3">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Children &amp; Learning Paths (Ages 5–10)
            </CardTitle>
            <CardDescription className="text-xs mt-0.5">
              Assign or switch each child&apos;s Girls&apos; or Boys&apos; Learning Path and view
              overall lesson completion. Individual quiz choices remain private.
            </CardDescription>
          </div>
          <Button
            type="button"
            size="sm"
            variant={showAddChild ? "outline" : "default"}
            onClick={() => {
              setAddChildError(null);
              setShowAddChild((prev) => !prev);
            }}
          >
            <Plus className="h-4 w-4" />
            {showAddChild ? "Close Form" : "Add Child Profile"}
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          {showAddChild && (
            <form
              onSubmit={handleAddChildSubmit}
              className="space-y-4 rounded-2xl border border-border bg-muted/25 p-4"
            >
              <p className="text-sm font-bold text-foreground">Create Another Child Profile</p>
              {addChildError && (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                >
                  {addChildError}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">
                    Name or Nickname *
                  </label>
                  <Input
                    maxLength={24}
                    value={newChildNickname}
                    onChange={(e) => setNewChildNickname(e.target.value)}
                    placeholder="e.g., Beka or Hana"
                    className="bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">
                    Age (5–10) *
                  </label>
                  <Input
                    type="number"
                    min={5}
                    max={10}
                    value={newChildAge}
                    onChange={(e) => setNewChildAge(e.target.value)}
                    className="bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">Avatar</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {AVATAR_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setNewChildAvatar(opt.id)}
                        className={`h-10 rounded-xl border text-xs font-semibold ${
                          newChildAvatar === opt.id
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-white text-muted-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground">
                  Learning Path *
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {(["girls", "boys"] as ChildLearningPath[]).map((pathKey) => {
                    const meta = CHILD_PATH_META[pathKey];
                    const selected = newChildPath === pathKey;
                    const isGirls = pathKey === "girls";
                    return (
                      <button
                        key={pathKey}
                        type="button"
                        onClick={() => setNewChildPath(pathKey)}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                          selected
                            ? isGirls
                              ? "border-[#7a2e7e] bg-[#f6e9f4]"
                              : "border-[#0e7c86] bg-[#e0f3f4]/80"
                            : "border-border bg-white hover:border-primary/40"
                        }`}
                      >
                        <span className="text-lg" aria-hidden="true">
                          {meta.emoji}
                        </span>
                        <span>
                          <span className="block text-xs font-bold text-foreground">
                            {meta.title}
                          </span>
                          <span className="block text-[11px] text-muted-foreground">
                            {meta.shortDescription}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setShowAddChild(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Child Profile
                </Button>
              </div>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {managedChildren.map((child) => {
              const summary = getChildCompletionSummary(child.id);
              const meta = child.learningPath ? CHILD_PATH_META[child.learningPath] : null;
              const isSelected = primaryChild?.id === child.id;
              return (
                <div
                  key={child.id}
                  className={`rounded-2xl border p-4 space-y-3 transition ${
                    isSelected
                      ? "border-primary/40 bg-primary/5"
                      : "border-border bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg" aria-hidden="true">
                          {meta ? meta.emoji : "🌱"}
                        </span>
                        <h4 className="font-display text-sm font-bold text-foreground">
                          {child.nickname}
                        </h4>
                        <Badge variant="outline" className="text-[10px]">
                          Age {child.age}
                        </Badge>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                        {meta
                          ? meta.title
                          : "Shared Safety Foundation (choose a path below)"}
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenChildView(child.id)}
                    >
                      <Play className="h-3.5 w-3.5" />
                      Open Child View
                    </Button>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>
                        {summary.completed} of {summary.total} lessons completed
                      </span>
                      <span className="font-semibold text-foreground">{summary.percent}%</span>
                    </div>
                    <Progress value={summary.percent} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60">
                    <span className="text-[11px] font-medium text-muted-foreground">
                      Learning path:
                    </span>
                    <div className="flex gap-1.5">
                      {(["girls", "boys"] as ChildLearningPath[]).map((pathKey) => {
                        const pathMeta = CHILD_PATH_META[pathKey];
                        const active = child.learningPath === pathKey;
                        return (
                          <button
                            key={pathKey}
                            type="button"
                            onClick={() => setChildLearningPath(child.id, pathKey)}
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                              active
                                ? pathKey === "girls"
                                  ? "border-[#7a2e7e] bg-[#f1dff0] text-[#7a2e7e]"
                                  : "border-[#0e7c86] bg-[#d5eff1] text-[#0e7c86]"
                                : "border-border bg-white text-muted-foreground hover:border-primary/40"
                            }`}
                          >
                            {pathMeta.emoji} {pathMeta.badgeLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Family Missions */}
      <div className="space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-primary" />
            {fc.parent.missionsTitle}
          </h3>
          <p className="text-xs text-muted-foreground">
            Finish a level quiz to unlock that week&apos;s mission and parent coaching guide.
          </p>
        </div>

        <div className="space-y-4">
          {familyMissions.map((mission) => (
            <Card
              key={mission.id}
              className={!mission.unlocked ? "opacity-65 bg-muted/20" : undefined}
            >
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={mission.unlocked ? "default" : "outline"}>
                      Level {mission.levelNumber}
                    </Badge>
                    <CardTitle className="text-base">{mission.title}</CardTitle>
                  </div>
                  {mission.unlocked ? (
                    <Button
                      size="sm"
                      variant={mission.completed ? "secondary" : "outline"}
                      onClick={() => toggleMissionComplete(mission.id)}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {mission.completed ? fc.parent.completed : fc.parent.markDone}
                    </Button>
                  ) : (
                    <Badge variant="outline">
                      <Lock className="h-3 w-3" /> Complete Level {mission.levelNumber} Quiz
                    </Badge>
                  )}
                </div>
              </CardHeader>

              {mission.unlocked && (
                <CardContent className="space-y-4 text-xs sm:text-sm">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl bg-muted/40 p-3.5 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {fc.parent.conversationCard}
                      </p>
                      <p>{mission.conversationCard}</p>
                    </div>
                    <div className="rounded-xl bg-muted/40 p-3.5 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                        {fc.parent.familyActivity}
                      </p>
                      <p>{mission.activity}</p>
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-secondary/30 dark:border-secondary/30 bg-eswas-tealTint/30 dark:bg-secondary/10 p-3.5 space-y-1.5">
                      <p className="text-xs font-bold text-secondary flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {fc.parent.whatToSay}
                      </p>
                      <ul className="space-y-1 text-xs text-muted-foreground list-disc list-inside">
                        {mission.whatToSay.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-eswas-coral/35 dark:border-accent/35 bg-eswas-coralTint/30 dark:bg-accent/10 p-3.5 space-y-1.5">
                      <p className="text-xs font-bold text-[#9b311b] dark:text-[#ffb4a2] flex items-center gap-1.5">
                        <XCircle className="h-3.5 w-3.5" />
                        {fc.parent.whatToAvoid}
                      </p>
                      <ul className="space-y-1 text-xs text-muted-foreground list-disc list-inside">
                        {mission.whatToAvoid.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Need Help Modal */}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Support Contacts (Placeholder)</DialogTitle>
            <DialogDescription>
              Clearly marked placeholder: replace with officially verified local Ethiopian support
              contacts and helplines before deployment.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="rounded-xl border border-eswas-coral/35 bg-eswas-coralTint/65 dark:border-accent/35 dark:bg-accent/15 p-3.5">
              <strong>[Placeholder — National / Regional Helpline]</strong>
              <p className="text-muted-foreground mt-1">
                Verify official hotline number with Ministry of Women &amp; Social Affairs or local
                hospital One-Stop Centers before live launch.
              </p>
            </div>
            <div className="rounded-xl border border-border p-3.5">
              <strong>Trusted School Counselor / Health Post</strong>
              <p className="text-muted-foreground mt-1">
                Speak with a trusted local school counselor, community health extension worker, or
                public hospital social-work desk.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
