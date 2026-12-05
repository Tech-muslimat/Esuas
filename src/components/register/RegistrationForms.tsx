"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import {
  AdultTrack,
  ChildAvatarId,
  ChildLearningPath,
  GuardianConsentStatus,
  RegisteredDemoAccount,
} from "@/types/dashboard";
import { CHILD_PATH_META } from "@/data/child-paths";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

export type RegisterPathKey = "child" | "teen" | "adult-campus" | "adult-family";

interface ChildDraft {
  id: string;
  nickname: string;
  age: string;
  learningPath: ChildLearningPath | "";
  gender: "prefer_not_to_say" | "girl" | "boy";
  avatarId: ChildAvatarId;
}

const DEFAULT_CHILD_DRAFT = (seed = 1): ChildDraft => ({
  id: `draft-${seed}`,
  nickname: "",
  age: "7",
  learningPath: "",
  gender: "prefer_not_to_say",
  avatarId: "sun",
});

function calculateAgeFromDob(dobStr: string): number | null {
  if (!dobStr) return null;
  const dob = new Date(dobStr);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

function isValidPhone(val: string): boolean {
  const digits = val.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function ChildProfilesEditor({
  childrenList,
  onChange,
  pin,
  onPinChange,
  pinLabel,
}: {
  childrenList: ChildDraft[];
  onChange: (next: ChildDraft[]) => void;
  pin: string;
  onPinChange: (v: string) => void;
  pinLabel: string;
}) {
  const updateChild = (idx: number, patch: Partial<ChildDraft>) => {
    onChange(childrenList.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  };

  return (
    <div className="space-y-4">
      {childrenList.map((child, idx) => (
        <div
          key={child.id}
          className="space-y-3 rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#2b1a2e]">Child Profile {idx + 1}</p>
            {childrenList.length > 1 && (
              <button
                type="button"
                onClick={() => onChange(childrenList.filter((_, i) => i !== idx))}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#b3261e] hover:bg-[#fde6df]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#6a566d]">
                Child&apos;s Name or Nickname *
              </label>
              <Input
                maxLength={24}
                value={child.nickname}
                onChange={(e) => updateChild(idx, { nickname: e.target.value })}
                placeholder="e.g., Maya or Beka (nickname)"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#6a566d]">Age (5–10) *</label>
              <Input
                type="number"
                min={5}
                max={10}
                value={child.age}
                onChange={(e) => updateChild(idx, { age: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <label className="text-xs font-semibold text-[#6a566d]">
                Learning Path Selection *
              </label>
              <span className="text-[11px] text-[#6a566d]">
                Selects storybook modules only (shared core safety is in both)
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {(["girls", "boys"] as ChildLearningPath[]).map((pathKey) => {
                const meta = CHILD_PATH_META[pathKey];
                const selected = child.learningPath === pathKey;
                const isGirls = pathKey === "girls";
                return (
                  <button
                    key={pathKey}
                    type="button"
                    onClick={() => updateChild(idx, { learningPath: pathKey })}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                      selected
                        ? isGirls
                          ? "border-[#7a2e7e] bg-[#f6e9f4] shadow-soft"
                          : "border-[#0e7c86] bg-[#e0f3f4]/80 shadow-soft"
                        : "border-[#ead8e8] bg-white hover:border-[#7a2e7e]/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg ${
                        isGirls ? "bg-[#f1dff0]" : "bg-[#d5eff1]"
                      }`}
                      aria-hidden="true"
                    >
                      {meta.emoji}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-xs font-bold ${
                          selected
                            ? isGirls
                              ? "text-[#7a2e7e]"
                              : "text-[#0e7c86]"
                            : "text-[#2b1a2e]"
                        }`}
                      >
                        {meta.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-[#6a566d]">
                        {meta.shortDescription}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#6a566d]">Gender (optional)</label>
              <select
                value={child.gender}
                onChange={(e) =>
                  updateChild(idx, {
                    gender: e.target.value as ChildDraft["gender"],
                  })
                }
                className="flex h-10 w-full rounded-xl border border-input bg-white px-3 py-2 text-sm text-[#2b1a2e]"
              >
                <option value="prefer_not_to_say">Prefer not to say</option>
                <option value="girl">Girl</option>
                <option value="boy">Boy</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#6a566d]">Avatar</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(["sun", "lion", "star", "tree"] as ChildAvatarId[]).map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => updateChild(idx, { avatarId: av })}
                    className={`h-10 rounded-xl border text-xs font-semibold capitalize ${
                      child.avatarId === av
                        ? "border-[#7a2e7e] bg-[#f1dff0] text-[#7a2e7e]"
                        : "border-[#ead8e8] bg-white text-[#6a566d]"
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...childrenList, DEFAULT_CHILD_DRAFT(Date.now())])}
      >
        <Plus className="h-4 w-4" />
        Add another child profile
      </Button>

      <div className="space-y-1.5 rounded-2xl border border-[#ead8e8] bg-[#f6e9f4]/60 p-4">
        <label className="text-xs font-semibold text-[#2b1a2e]">{pinLabel} *</label>
        <Input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={(e) => onPinChange(e.target.value.replace(/\D/g, "").slice(0, 4))}
          placeholder="4-digit PIN (e.g., 4 digits)"
          className="max-w-[200px] bg-white text-center text-base tracking-[0.35em]"
        />
        <p className="text-[11px] text-[#6a566d]">
          Parents use this 4-digit Family PIN when leaving Child View or opening Parent View.
        </p>
      </div>
    </div>
  );
}

function DemoNationalIdNotice({ ownerLabel }: { ownerLabel: string }) {
  return (
    <div className="rounded-xl border border-[#0e7c86]/25 bg-[#e0f3f4]/60 p-3 text-xs text-[#2b1a2e]">
      <p className="font-semibold text-[#0e7c86]">Privacy Notice ({ownerLabel})</p>
      <p className="mt-0.5 text-[#6a566d]">
        Use a clearly labelled fictional demo ID (such as{" "}
        <code className="rounded bg-white px-1 py-0.5 text-[#2b1a2e]">DEMO-ID-0001</code>). Real
        IDs are not verified, and ID values are never stored in localStorage, logged, or shown in
        public profiles.
      </p>
    </div>
  );
}

export function RegistrationFlow({
  selectedPath,
  onBackToSelection,
  onResetAll,
}: {
  selectedPath: RegisterPathKey;
  onBackToSelection: () => void;
  onResetAll: () => void;
}) {
  const router = useRouter();
  const { registerDemoProfile, enterLearningPath, registeredAccounts } = useSafeSteps();

  const [step, setStep] = useState<1 | 2 | 3>(1); // Within form: 1 = Account/Primary, 2 = Safety/Profile, 3 = Confirmed
  const [error, setError] = useState<string | null>(null);
  const [completedAccount, setCompletedAccount] = useState<RegisteredDemoAccount | null>(null);

  // Common password state (validated in memory only, never persisted)
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Little Learners (Parent-managed)
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [parentNationalId, setParentNationalId] = useState("");
  const [childrenDrafts, setChildrenDrafts] = useState<ChildDraft[]>([DEFAULT_CHILD_DRAFT(1)]);
  const [childPin, setChildPin] = useState("");

  // Teen (11-18)
  const [teenName, setTeenName] = useState("");
  const [teenInputMode, setTeenInputMode] = useState<"age" | "dob">("age");
  const [teenAge, setTeenAge] = useState("15");
  const [teenDob, setTeenDob] = useState("");
  const [teenContact, setTeenContact] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [guardianConsent, setGuardianConsent] =
    useState<GuardianConsentStatus>("consent_recorded");

  // Adult (18+)
  const [adultName, setAdultName] = useState("");
  const [adultDob, setAdultDob] = useState("");
  const [adultPhone, setAdultPhone] = useState("");
  const [adultEmail, setAdultEmail] = useState("");
  const [adultNationalId, setAdultNationalId] = useState("");
  const [adultTrack, setAdultTrack] = useState<AdultTrack>(
    selectedPath === "adult-family" ? "home-family" : "campus-work"
  );
  const [createFamilySpace, setCreateFamilySpace] = useState(
    selectedPath === "adult-family"
  );
  const [familySpaceName, setFamilySpaceName] = useState("");
  const [addChildrenInAdult, setAddChildrenInAdult] = useState(false);
  const [adultChildrenDrafts, setAdultChildrenDrafts] = useState<ChildDraft[]>([
    DEFAULT_CHILD_DRAFT(2),
  ]);
  const [adultChildPin, setAdultChildPin] = useState("");

  const isChild = selectedPath === "child";
  const isTeen = selectedPath === "teen";
  const isAdult = selectedPath === "adult-campus" || selectedPath === "adult-family";

  const stepLabels = isChild
    ? ["Choose Path", "Parent / Guardian", "Child Profiles", "Confirmed"]
    : isTeen
    ? ["Choose Path", "Teen Account", "Guardian & Privacy", "Confirmed"]
    : ["Choose Path", "Adult Details", "Track & Family Space", "Confirmed"];

  // Overall progress: Choose Path was step 1 (25%), form step 1 -> 50%, step 2 -> 75%, confirmed -> 100%
  const progressPct = step === 1 ? 50 : step === 2 ? 75 : 100;

  const handleNextStep = () => {
    setError(null);

    if (isChild) {
      if (!parentName.trim()) return setError("Please enter the parent or guardian full name.");
      if (!isValidPhone(parentPhone))
        return setError("Please enter a valid parent or guardian phone number.");
      if (!parentNationalId.trim() || parentNationalId.trim().length < 4)
        return setError("Please enter a fictional demo National ID for the parent/guardian.");
      if (password.length < 6)
        return setError("Password must be at least 6 characters long.");
      if (password !== confirmPassword)
        return setError("Password and confirm password do not match.");
      setStep(2);
      return;
    }

    if (isTeen) {
      if (!teenName.trim()) return setError("Please enter your full name or preferred name.");
      const resolvedAge =
        teenInputMode === "age" ? Number(teenAge) : calculateAgeFromDob(teenDob);
      if (resolvedAge === null || Number.isNaN(resolvedAge) || resolvedAge < 11 || resolvedAge > 18) {
        return setError("Know Your Rights registration is for learners aged 11–18.");
      }
      const contactTrimmed = teenContact.trim();
      const validContact =
        isValidPhone(contactTrimmed) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrimmed);
      if (!validContact)
        return setError("Please enter a valid phone number or email address.");
      if (password.length < 6)
        return setError("Password must be at least 6 characters long.");
      if (password !== confirmPassword)
        return setError("Password and confirm password do not match.");
      setStep(2);
      return;
    }

    if (isAdult) {
      if (!adultName.trim()) return setError("Please enter your full name.");
      const computedAge = calculateAgeFromDob(adultDob);
      if (computedAge === null || computedAge < 18)
        return setError("Adult registration requires a date of birth showing age 18 or older.");
      if (!isValidPhone(adultPhone))
        return setError("Please enter a valid phone number.");
      if (adultEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adultEmail.trim()))
        return setError("Please enter a valid optional email address, or leave it blank.");
      if (!adultNationalId.trim() || adultNationalId.trim().length < 4)
        return setError("Please enter a fictional demo National ID for your adult profile.");
      if (password.length < 6)
        return setError("Password must be at least 6 characters long.");
      if (password !== confirmPassword)
        return setError("Password and confirm password do not match.");
      setStep(2);
    }
  };

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isChild) {
      for (let i = 0; i < childrenDrafts.length; i++) {
        const ch = childrenDrafts[i];
        const ageNum = Number(ch.age);
        if (!ch.nickname.trim())
          return setError(`Please enter a name or nickname for Child Profile ${i + 1}.`);
        if (Number.isNaN(ageNum) || ageNum < 5 || ageNum > 10)
          return setError(`Age for Child Profile ${i + 1} must be between 5 and 10.`);
        if (!ch.learningPath)
          return setError(
            `Please choose Girls' Learning Path or Boys' Learning Path for Child Profile ${i + 1}.`
          );
      }
      if (!/^\d{4}$/.test(childPin))
        return setError("Please set a 4-digit Child Profile Access PIN.");

      const account = registerDemoProfile({
        ageGroup: "child",
        displayName: parentName.trim(),
        ageLabel: "Ages 5–10 (Parent-Managed)",
        parentPin: childPin,
        children: childrenDrafts.map((c) => ({
          nickname: c.nickname.trim(),
          age: Number(c.age),
          learningPath: c.learningPath as ChildLearningPath,
          gender: c.gender,
          avatarId: c.avatarId,
        })),
      });

      // Clear sensitive in-memory fields immediately
      setParentNationalId("");
      setPassword("");
      setConfirmPassword("");
      setCompletedAccount(account);
      setStep(3);
      return;
    }

    if (isTeen) {
      if (!guardianName.trim())
        return setError("Please enter your parent or guardian's name.");
      if (!isValidPhone(guardianPhone))
        return setError("Please enter a valid guardian contact number.");

      const resolvedAge =
        teenInputMode === "age" ? Number(teenAge) : calculateAgeFromDob(teenDob);
      const account = registerDemoProfile({
        ageGroup: "teen",
        displayName: teenName.trim(),
        ageLabel: `Age ${resolvedAge ?? 15} (11–18)`,
        guardianName: guardianName.trim(),
        guardianConsentStatus: guardianConsent,
      });

      setPassword("");
      setConfirmPassword("");
      setCompletedAccount(account);
      setStep(3);
      return;
    }

    if (isAdult) {
      if (adultTrack === "home-family" && addChildrenInAdult) {
        for (let i = 0; i < adultChildrenDrafts.length; i++) {
          const ch = adultChildrenDrafts[i];
          const ageNum = Number(ch.age);
          if (!ch.nickname.trim())
            return setError(`Please enter a nickname for Child Profile ${i + 1}.`);
          if (Number.isNaN(ageNum) || ageNum < 5 || ageNum > 10)
            return setError(`Child Profile ${i + 1} age must be between 5 and 10.`);
          if (!ch.learningPath)
            return setError(
              `Please choose Girls' Learning Path or Boys' Learning Path for Child Profile ${i + 1}.`
            );
        }
        if (!/^\d{4}$/.test(adultChildPin))
          return setError("Please set a 4-digit Family PIN for your child profile(s).");
      }

      const account = registerDemoProfile({
        ageGroup: "adult",
        adultTrack,
        displayName: adultName.trim(),
        ageLabel:
          adultTrack === "campus-work"
            ? "Adults 18+ · Campus & Work"
            : "Adults 18+ · Home & Family",
        familySpaceName:
          adultTrack === "home-family" && createFamilySpace
            ? familySpaceName.trim() || `${adultName.trim().split(/\s+/)[0]}'s Safe Space`
            : undefined,
        parentPin:
          adultTrack === "home-family" && addChildrenInAdult ? adultChildPin : undefined,
        children:
          adultTrack === "home-family" && addChildrenInAdult
            ? adultChildrenDrafts.map((c) => ({
                nickname: c.nickname.trim(),
                age: Number(c.age),
                learningPath: c.learningPath as ChildLearningPath,
                gender: c.gender,
                avatarId: c.avatarId,
              }))
            : undefined,
      });

      setAdultNationalId("");
      setPassword("");
      setConfirmPassword("");
      setCompletedAccount(account);
      setStep(3);
    }
  };

  const handleEnterExperience = (destination = "/dashboard") => {
    if (!completedAccount) return;
    enterLearningPath(
      completedAccount.ageGroup,
      completedAccount.adultTrack ?? null
    );
    router.push(destination);
  };

  return (
    <Card className="mx-auto mt-6 max-w-2xl border-[#ead8e8] bg-white shadow-card">
      <CardContent className="space-y-6 p-6 sm:p-8">
        {/* Progress Indicator */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#6a566d]">
            <span className="text-[#7a2e7e]">
              {isChild
                ? "Little Learners (5–10) · Parent-Managed"
                : isTeen
                ? "Know Your Rights (11–18) · Independent Teen"
                : adultTrack === "campus-work"
                ? "Adults (18+) · Campus and Work"
                : "Adults (18+) · Home and Family"}
            </span>
            <span>{progressPct}% complete</span>
          </div>
          <Progress value={progressPct} />
          <div className="grid grid-cols-4 gap-1.5 text-center text-[11px]">
            {stepLabels.map((label, idx) => {
              const activeIdx = step; // 1 => 2nd pill, 2 => 3rd pill, 3 => 4th pill
              const done = idx < activeIdx;
              const current = idx === activeIdx;
              return (
                <div
                  key={label}
                  className={`rounded-lg px-2 py-1 font-medium ${
                    current
                      ? "bg-[#f1dff0] font-bold text-[#7a2e7e]"
                      : done
                      ? "bg-[#e0f3f4] text-[#0e7c86]"
                      : "bg-[#fdf8fc] text-[#6a566d]"
                  }`}
                >
                  {idx + 1}. {label}
                </div>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#b3261e]/30 bg-[#fde6df]/70 px-4 py-3 text-xs sm:text-sm font-medium text-[#b3261e]"
          >
            {error}
          </div>
        )}

        {/* STEP 1 OF FORM */}
        {step === 1 && (
          <div className="space-y-4">
            {isChild && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Parent or Guardian Details
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Parents register with their own phone to manage child profiles and learning
                    progress. Young children do not have independent accounts.
                  </p>
                </div>

                <DemoNationalIdNotice ownerLabel="Parent/Guardian National ID" />

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Parent / Guardian Full Name *
                    </label>
                    <Input
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Parent Phone Number *
                    </label>
                    <Input
                      type="tel"
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="+251 9xx xxx xxx"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#6a566d]">
                    Parent / Guardian Fictional Demo National ID *
                  </label>
                  <Input
                    value={parentNationalId}
                    onChange={(e) => setParentNationalId(e.target.value)}
                    placeholder="Fictional demo ID (e.g., DEMO-ID-0001)"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">Password *</label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Confirm Password *
                    </label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                    />
                  </div>
                </div>
              </>
            )}

            {isTeen && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Your Independent Teen Profile (11–18)
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Teens register independently and control their own learning progress. No
                    National ID is requested for minors.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#6a566d]">
                    Full Name or Preferred Name *
                  </label>
                  <Input
                    value={teenName}
                    onChange={(e) => setTeenName(e.target.value)}
                    placeholder="Preferred name or full name"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Age or Date of Birth (11–18) *
                    </label>
                    <div className="inline-flex rounded-lg border border-[#ead8e8] bg-[#fdf8fc] p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setTeenInputMode("age")}
                        className={`rounded-md px-2.5 py-1 font-semibold ${
                          teenInputMode === "age"
                            ? "bg-[#7a2e7e] text-white"
                            : "text-[#6a566d]"
                        }`}
                      >
                        Enter Age
                      </button>
                      <button
                        type="button"
                        onClick={() => setTeenInputMode("dob")}
                        className={`rounded-md px-2.5 py-1 font-semibold ${
                          teenInputMode === "dob"
                            ? "bg-[#7a2e7e] text-white"
                            : "text-[#6a566d]"
                        }`}
                      >
                        Date of Birth
                      </button>
                    </div>
                  </div>
                  {teenInputMode === "age" ? (
                    <Input
                      type="number"
                      min={11}
                      max={18}
                      value={teenAge}
                      onChange={(e) => setTeenAge(e.target.value)}
                      placeholder="11–18"
                    />
                  ) : (
                    <Input
                      type="date"
                      value={teenDob}
                      onChange={(e) => setTeenDob(e.target.value)}
                    />
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#6a566d]">
                    Phone Number or Email *
                  </label>
                  <Input
                    value={teenContact}
                    onChange={(e) => setTeenContact(e.target.value)}
                    placeholder="Phone number or email"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">Password *</label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Confirm Password *
                    </label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                    />
                  </div>
                </div>
              </>
            )}

            {isAdult && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">Adult Registration (18+)</h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Create your adult learning profile before confirming your{" "}
                    {adultTrack === "campus-work" ? "Campus and Work" : "Home and Family"} path.
                  </p>
                </div>

                <DemoNationalIdNotice ownerLabel="Adult Learner National ID" />

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">Full Name *</label>
                    <Input
                      value={adultName}
                      onChange={(e) => setAdultName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Date of Birth (18+) *
                    </label>
                    <Input
                      type="date"
                      value={adultDob}
                      onChange={(e) => setAdultDob(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Phone Number *
                    </label>
                    <Input
                      type="tel"
                      value={adultPhone}
                      onChange={(e) => setAdultPhone(e.target.value)}
                      placeholder="+251 9xx xxx xxx"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Email (optional)
                    </label>
                    <Input
                      type="email"
                      value={adultEmail}
                      onChange={(e) => setAdultEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#6a566d]">
                    Adult Learner Fictional Demo National ID *
                  </label>
                  <Input
                    value={adultNationalId}
                    onChange={(e) => setAdultNationalId(e.target.value)}
                    placeholder="Fictional demo ID (e.g., DEMO-ID-0002)"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">Password *</label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Confirm Password *
                    </label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Button type="button" variant="outline" onClick={onBackToSelection}>
                <ArrowLeft className="h-4 w-4" />
                Change Path
              </Button>
              <Button type="button" onClick={handleNextStep}>
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2 OF FORM */}
        {step === 2 && (
          <form onSubmit={handleSubmitRegistration} className="space-y-4">
            {isChild && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Add Child Profile(s) (Ages 5–10)
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Add one or more children managed under your parent phone and protected by your
                    4-digit PIN.
                  </p>
                </div>

                <ChildProfilesEditor
                  childrenList={childrenDrafts}
                  onChange={setChildrenDrafts}
                  pin={childPin}
                  onPinChange={setChildPin}
                  pinLabel="Child Profile Access PIN (4 digits)"
                />
              </>
            )}

            {isTeen && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Guardian Contact &amp; Privacy Boundaries
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    We record an emergency/guardian contact for safety while keeping your learning
                    private.
                  </p>
                </div>

                <div className="rounded-xl border border-[#0e7c86]/25 bg-[#e0f3f4]/60 p-3.5 text-xs text-[#2b1a2e]">
                  <p className="font-semibold text-[#0e7c86]">Teen Learning Privacy</p>
                  <p className="mt-0.5 text-[#6a566d]">
                    You control your own Know Your Rights dashboard. Parents do not receive
                    automatic access to your private learning reflections or companion chats.
                  </p>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Guardian Full Name *
                    </label>
                    <Input
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="Parent or trusted guardian name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#6a566d]">
                      Guardian Contact Number *
                    </label>
                    <Input
                      type="tel"
                      value={guardianPhone}
                      onChange={(e) => setGuardianPhone(e.target.value)}
                      placeholder="+251 9xx xxx xxx"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#6a566d]">
                    Guardian Consent / Contact Status *
                  </label>
                  <div className="space-y-2">
                    {(
                      [
                        {
                          id: "consent_recorded",
                          label: "Guardian consent recorded",
                          desc: "My guardian knows I am using እሷስ for rights & safety learning.",
                        },
                        {
                          id: "pending_guardian_contact",
                          label: "Guardian contacted — pending confirmation",
                          desc: "Guardian details saved; confirmation pending in this demo.",
                        },
                        {
                          id: "discreet_counselor_support",
                          label: "Prefer discreet review / school counselor guidance",
                          desc: "Keeps learning private and prioritizes discreet helper pathways.",
                        },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGuardianConsent(opt.id)}
                        className={`w-full rounded-xl border p-3 text-left transition-all ${
                          guardianConsent === opt.id
                            ? "border-[#7a2e7e] bg-[#f1dff0]/60"
                            : "border-[#ead8e8] bg-white hover:bg-[#fdf8fc]"
                        }`}
                      >
                        <p className="text-xs sm:text-sm font-semibold text-[#2b1a2e]">
                          {opt.label}
                        </p>
                        <p className="text-xs text-[#6a566d]">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {isAdult && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Select Adult Path &amp; Space
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Confirm whether you are joining Campus and Work (unmarried) or Home and Family
                    (married).
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setAdultTrack("campus-work")}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      adultTrack === "campus-work"
                        ? "border-[#0e7c86] bg-[#e0f3f4]/50 ring-2 ring-[#0e7c86]/20"
                        : "border-[#ead8e8] bg-white"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-[#0e7c86]">Unmarried adults</p>
                    <p className="mt-0.5 font-bold text-[#2b1a2e]">Campus and Work</p>
                    <p className="mt-1 text-xs text-[#6a566d]">
                      Consent, workplace &amp; campus rights, digital safety, and bystander support.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAdultTrack("home-family");
                      setCreateFamilySpace(true);
                    }}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      adultTrack === "home-family"
                        ? "border-[#7a2e7e] bg-[#f1dff0]/55 ring-2 ring-[#7a2e7e]/20"
                        : "border-[#ead8e8] bg-white"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-[#7a2e7e]">Married adults</p>
                    <p className="mt-0.5 font-bold text-[#2b1a2e]">Home and Family</p>
                    <p className="mt-1 text-xs text-[#6a566d]">
                      Healthy marriage, family rights, safe parenting, and optional Family Space.
                    </p>
                  </button>
                </div>

                {adultTrack === "home-family" && (
                  <div className="space-y-4 rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#2b1a2e]">
                          Create a Family / Safe Space
                        </p>
                        <p className="text-xs text-[#6a566d]">
                          Connects with Family Club missions and lets you add child profiles now or
                          later.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        aria-label="Create Family Safe Space"
                        checked={createFamilySpace}
                        onChange={(e) => setCreateFamilySpace(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#7a2e7e]"
                      />
                    </div>

                    {createFamilySpace && (
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#6a566d]">
                            Family / Safe Space Name (optional)
                          </label>
                          <Input
                            maxLength={32}
                            value={familySpaceName}
                            onChange={(e) => setFamilySpaceName(e.target.value)}
                            placeholder="e.g., Selam Family Club"
                            className="bg-white"
                          />
                        </div>

                        <label className="flex items-center gap-2 text-xs font-medium text-[#2b1a2e]">
                          <input
                            type="checkbox"
                            checked={addChildrenInAdult}
                            onChange={(e) => setAddChildrenInAdult(e.target.checked)}
                            className="h-4 w-4 accent-[#7a2e7e]"
                          />
                          <span>
                            Add child profile(s) now (you can also add children later in Parent
                            View)
                          </span>
                        </label>

                        {addChildrenInAdult && (
                          <ChildProfilesEditor
                            childrenList={adultChildrenDrafts}
                            onChange={setAdultChildrenDrafts}
                            pin={adultChildPin}
                            onPinChange={setAdultChildPin}
                            pinLabel="Family Safety PIN (4 digits)"
                          />
                        )}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setError(null);
                  setStep(1);
                }}
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button type="submit" variant="secondary">
                <UserPlus className="h-4 w-4" />
                Complete Demo Registration
              </Button>
            </div>
          </form>
        )}

        {/* STEP 3: CONFIRMATION */}
        {step === 3 && completedAccount && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e0f3f4] text-[#0e7c86]">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#2b1a2e]">
                Registration Complete (Demo)
              </h2>
              <p className="mt-1 text-sm text-[#6a566d]">
                Your non-sensitive demo profile is saved locally without overwriting existing
                learner progress.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-4 text-left text-xs sm:text-sm space-y-1.5">
              <p>
                <strong className="text-[#2b1a2e]">Profile:</strong> {completedAccount.displayName}
              </p>
              <p>
                <strong className="text-[#2b1a2e]">Path:</strong> {completedAccount.ageLabel}
              </p>
              {completedAccount.childNicknames && completedAccount.childNicknames.length > 0 && (
                <p>
                  <strong className="text-[#2b1a2e]">Child Profile(s):</strong>{" "}
                  {completedAccount.childNicknames.join(", ")}
                </p>
              )}
              {completedAccount.familySpaceName && (
                <p>
                  <strong className="text-[#2b1a2e]">Family / Safe Space:</strong>{" "}
                  {completedAccount.familySpaceName}
                </p>
              )}
              {completedAccount.guardianName && (
                <p>
                  <strong className="text-[#2b1a2e]">Guardian Contact Recorded:</strong>{" "}
                  {completedAccount.guardianName}
                </p>
              )}
              <p className="flex items-center gap-1.5 pt-1 text-[11px] text-[#0e7c86]">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                National ID and password were validated in memory only and never stored. Total
                demo registrations saved on device: {registeredAccounts.length}.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => handleEnterExperience("/dashboard")}>
                <ShieldCheck className="h-4 w-4" />
                Enter Learning Experience
              </Button>
              {completedAccount.adultTrack === "home-family" && (
                <Button
                  variant="secondary"
                  onClick={() => handleEnterExperience("/parent-educator")}
                >
                  Open Family Club Parent View
                </Button>
              )}
              <Button variant="outline" onClick={onResetAll}>
                Register another demo user
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
