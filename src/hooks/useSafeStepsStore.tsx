"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AGE_PROFILES, getInitialProfileForAge } from "@/data";
import { ragEngine } from "@/lib/rag/retriever";
import {
  buildInitialTutorGreeting,
  containsPotentialIdentifyingInfo,
  DEFAULT_ACCESSIBILITY,
  DEFAULT_PARENT_EDUCATOR,
  getAnonymousHandle,
  INITIAL_MODERATOR_LOGS,
} from "@/stores/safesteps-helpers";
import {
  AccessibilitySettings,
  AgeGroup,
  AgeGroupProfile,
  CommunityCategory,
  DailySmsMessage,
  LessonItem,
  ModeratorLogEntry,
  ParentEducatorSettings,
  TutorMessage,
  VoluntarySupportRequest,
} from "@/types/dashboard";

const STORAGE_KEY_PREFIX = "safesteps_isolated_profile_v2_";
const ACTIVE_AGE_KEY = "safesteps_active_age_group_v1";
const THEME_KEY = "safesteps_theme_v1";
const ACCESSIBILITY_KEY = "safesteps_accessibility_v1";
const PARENT_KEY = "safesteps_parent_educator_v1";
const TUTOR_KEY_PREFIX = "safesteps_isolated_tutor_v2_";

interface SafeStepsContextValue {
  ageGroup: AgeGroup;
  profile: AgeGroupProfile;
  allCommunityPostsForModerator: {
    ageGroup: AgeGroup;
    post: AgeGroupProfile["communityPosts"][number];
  }[];
  moderatorLogs: ModeratorLogEntry[];
  accessibility: AccessibilitySettings;
  parentEducator: ParentEducatorSettings;
  isDark: boolean;
  isOnline: boolean;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
  isLoggedOut: boolean;
  pendingAgeTarget: AgeGroup | null;
  tutorMessages: TutorMessage[];
  setAgeGroup: (next: AgeGroup) => void;
  cancelAgeSwitch: () => void;
  confirmAgeSwitchWithPasscode: (code: string) => boolean;
  toggleTheme: () => void;
  toggleOnlineMode: () => void;
  toggleSidebarCollapsed: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchQuery: (q: string) => void;
  updateAccessibility: (updates: Partial<AccessibilitySettings>) => void;
  updateParentEducator: (updates: Partial<ParentEducatorSettings>) => void;
  completeLessonQuiz: (lessonId: string) => { unlockedNextId: string | null; xpGained: number };
  updateLessonProgress: (lessonId: string, percent: number) => void;
  savePrivateReflection: (lessonId: string, lessonTitle: string, text: string) => void;
  togglePostReaction: (postId: string) => void;
  addCommunityPost: (
    category: CommunityCategory,
    content: string
  ) => { ok: boolean; error?: string };
  addCommunityComment: (postId: string, text: string) => { ok: boolean; error?: string };
  reportCommunityPost: (postId: string, reason?: string) => void;
  moderateCommunityPost: (
    targetAgeGroup: AgeGroup,
    postId: string,
    decision: "approved" | "removed",
    note: string
  ) => void;
  updateSmsPreferences: (updates: Partial<DailySmsMessage>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleEventRsvp: (eventId: string) => void;
  submitVoluntarySupportRequest: (
    topic: string,
    preferredChannel: VoluntarySupportRequest["preferredChannel"],
    note: string
  ) => void;
  sendTutorMessage: (text: string, lessonContextTitle?: string) => void;
  resetTutorChat: () => void;
  logout: () => void;
  signInAsAgeGroup: (group: AgeGroup) => void;
  resetCurrentAgeDemoData: () => void;
}

const SafeStepsContext = createContext<SafeStepsContextValue | null>(null);

function getStorageKey(group: AgeGroup): string {
  return `${STORAGE_KEY_PREFIX}${group}`;
}

function getTutorStorageKey(group: AgeGroup): string {
  return `${TUTOR_KEY_PREFIX}${group}`;
}

export function SafeStepsProvider({ children }: { children: React.ReactNode }) {
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>("teen");
  const [profilesByAge, setProfilesByAge] = useState<Record<AgeGroup, AgeGroupProfile>>(() => ({
    child: getInitialProfileForAge("child"),
    teen: getInitialProfileForAge("teen"),
    adult: getInitialProfileForAge("adult"),
  }));
  const [accessibility, setAccessibility] =
    useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  const [parentEducator, setParentEducator] =
    useState<ParentEducatorSettings>(DEFAULT_PARENT_EDUCATOR);
  const [moderatorLogs, setModeratorLogs] =
    useState<ModeratorLogEntry[]>(INITIAL_MODERATOR_LOGS);

  const [isDark, setIsDark] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [pendingAgeTarget, setPendingAgeTarget] = useState<AgeGroup | null>(null);

  const [tutorByAge, setTutorByAge] = useState<Record<AgeGroup, TutorMessage[]>>(() => ({
    child: [buildInitialTutorGreeting(AGE_PROFILES.child, true)],
    teen: [buildInitialTutorGreeting(AGE_PROFILES.teen, true)],
    adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, true)],
  }));

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark") {
        setIsDark(true);
        document.documentElement.classList.add("dark");
      }

      const savedAge = localStorage.getItem(ACTIVE_AGE_KEY) as AgeGroup | null;
      if (savedAge && (savedAge === "child" || savedAge === "teen" || savedAge === "adult")) {
        setAgeGroupState(savedAge);
      }

      const savedA11y = localStorage.getItem(ACCESSIBILITY_KEY);
      if (savedA11y) {
        setAccessibility({ ...DEFAULT_ACCESSIBILITY, ...JSON.parse(savedA11y) });
      }

      const savedParent = localStorage.getItem(PARENT_KEY);
      if (savedParent) {
        const parsedParent = JSON.parse(savedParent) as Partial<ParentEducatorSettings>;
        setParentEducator({
          ...DEFAULT_PARENT_EDUCATOR,
          ...parsedParent,
          agePasscodes: {
            ...DEFAULT_PARENT_EDUCATOR.agePasscodes,
            ...(parsedParent.agePasscodes ?? {}),
          },
        });
      }

      (["child", "teen", "adult"] as AgeGroup[]).forEach((group) => {
        const raw = localStorage.getItem(getStorageKey(group));
        if (raw) {
          const parsed = JSON.parse(raw) as AgeGroupProfile;
          if (parsed && parsed.ageGroup === group) {
            setProfilesByAge((prev) => ({ ...prev, [group]: parsed }));
          }
        }
        const rawTutor = localStorage.getItem(getTutorStorageKey(group));
        if (rawTutor) {
          const parsedTutor = JSON.parse(rawTutor) as TutorMessage[];
          if (Array.isArray(parsedTutor) && parsedTutor.length > 0) {
            setTutorByAge((prev) => ({ ...prev, [group]: parsedTutor }));
          }
        }
      });
    } catch {
      // Safe fallback to defaults
    }
  }, []);

  // Apply font scaling and high-contrast classes cleanly on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("a11y-font-large", "a11y-font-xl", "a11y-high-contrast");
    if (accessibility.fontSize === "large") root.classList.add("a11y-font-large");
    if (accessibility.fontSize === "xl") root.classList.add("a11y-font-xl");
    if (accessibility.highContrast) root.classList.add("a11y-high-contrast");
  }, [accessibility.fontSize, accessibility.highContrast]);

  const persistProfile = useCallback((group: AgeGroup, nextProfile: AgeGroupProfile) => {
    try {
      localStorage.setItem(getStorageKey(group), JSON.stringify(nextProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const updateProfileForGroup = useCallback(
    (group: AgeGroup, updater: (prev: AgeGroupProfile) => AgeGroupProfile) => {
      setProfilesByAge((prevMap) => {
        const updated = updater(prevMap[group]);
        persistProfile(group, updated);
        return { ...prevMap, [group]: updated };
      });
    },
    [persistProfile]
  );

  const updateActiveProfile = useCallback(
    (updater: (prev: AgeGroupProfile) => AgeGroupProfile) => {
      updateProfileForGroup(ageGroup, updater);
    },
    [ageGroup, updateProfileForGroup]
  );

  const applyAgeGroupSwitch = useCallback((next: AgeGroup) => {
    setAgeGroupState(next);
    setSearchQuery("");
    setMobileMenuOpen(false);
    setIsLoggedOut(false);
    setPendingAgeTarget(null);
    try {
      localStorage.setItem(ACTIVE_AGE_KEY, next);
    } catch {
      // Ignore
    }
  }, []);

  const setAgeGroup = useCallback(
    (next: AgeGroup) => {
      if (next === ageGroup && !isLoggedOut) {
        setMobileMenuOpen(false);
        return;
      }
      setMobileMenuOpen(false);
      setPendingAgeTarget(next);
    },
    [ageGroup, isLoggedOut]
  );

  const cancelAgeSwitch = useCallback(() => {
    setPendingAgeTarget(null);
  }, []);

  const confirmAgeSwitchWithPasscode = useCallback(
    (code: string) => {
      if (!pendingAgeTarget) return false;
      const expected =
        parentEducator.agePasscodes?.[pendingAgeTarget] ??
        parentEducator.guardianPasscode;
      if (code.trim() === expected) {
        applyAgeGroupSwitch(pendingAgeTarget);
        return true;
      }
      return false;
    },
    [
      applyAgeGroupSwitch,
      parentEducator.agePasscodes,
      parentEducator.guardianPasscode,
      pendingAgeTarget,
    ]
  );

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem(THEME_KEY, "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem(THEME_KEY, "light");
      }
      return next;
    });
  }, []);

  const toggleOnlineMode = useCallback(() => {
    setIsOnline((prev) => !prev);
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const updateAccessibility = useCallback((updates: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(ACCESSIBILITY_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const updateParentEducator = useCallback((updates: Partial<ParentEducatorSettings>) => {
    setParentEducator((prev) => {
      const next = {
        ...prev,
        ...updates,
        agePasscodes: updates.agePasscodes
          ? { ...prev.agePasscodes, ...updates.agePasscodes }
          : prev.agePasscodes,
        allowedModules: updates.allowedModules
          ? { ...prev.allowedModules, ...updates.allowedModules }
          : prev.allowedModules,
      };
      try {
        localStorage.setItem(PARENT_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const completeLessonQuiz = useCallback(
    (lessonId: string) => {
      let unlockedNextId: string | null = null;
      let xpGained = 0;

      setProfilesByAge((prevMap) => {
        const current = prevMap[ageGroup];
        const targetIndex = current.lessons.findIndex((l) => l.id === lessonId);
        if (targetIndex === -1) return prevMap;

        const targetLesson = current.lessons[targetIndex];
        const wasAlreadyCompleted = targetLesson.status === "completed";
        xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;

        const updatedLessons: LessonItem[] = current.lessons.map((lesson, idx) => {
          if (idx === targetIndex) {
            return { ...lesson, status: "completed", progressPercent: 100 };
          }
          if (idx === targetIndex + 1 && lesson.status === "locked") {
            unlockedNextId = lesson.id;
            return {
              ...lesson,
              status: "current",
              progressPercent: Math.max(lesson.progressPercent, 10),
            };
          }
          return lesson;
        });

        const newXp = current.xpTotal + xpGained;
        const newLevel = newXp >= current.xpToNextLevel ? current.level + 1 : current.level;
        const newNextLevel =
          newXp >= current.xpToNextLevel ? current.xpToNextLevel + 400 : current.xpToNextLevel;

        const updatedBadges = current.badges.map((b) => {
          if (
            b.id.endsWith("-3") &&
            !b.earned &&
            updatedLessons.filter((l) => l.status === "completed").length >= 2
          ) {
            return { ...b, earned: true, earnedDate: "Today" };
          }
          return b;
        });

        const nextProfile: AgeGroupProfile = {
          ...current,
          lessons: updatedLessons,
          xpTotal: newXp,
          level: newLevel,
          xpToNextLevel: newNextLevel,
          dailyCompletedMinutes: Math.min(
            current.dailyGoalMinutes,
            current.dailyCompletedMinutes + (wasAlreadyCompleted ? 0 : 5)
          ),
          badges: updatedBadges,
        };

        persistProfile(ageGroup, nextProfile);
        return { ...prevMap, [ageGroup]: nextProfile };
      });

      return { unlockedNextId, xpGained };
    },
    [ageGroup, persistProfile]
  );

  const updateLessonProgress = useCallback(
    (lessonId: string, percent: number) => {
      updateActiveProfile((prev) => ({
        ...prev,
        lessons: prev.lessons.map((l) =>
          l.id === lessonId && l.status !== "completed"
            ? { ...l, progressPercent: Math.max(l.progressPercent, percent) }
            : l
        ),
      }));
    },
    [updateActiveProfile]
  );

  const savePrivateReflection = useCallback(
    (lessonId: string, lessonTitle: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      updateActiveProfile((prev) => ({
        ...prev,
        privateReflections: [
          {
            id: `ref-${Date.now()}`,
            lessonId,
            lessonTitle,
            text: trimmed,
            savedAt: "Today (Private)",
          },
          ...prev.privateReflections,
        ],
      }));
    },
    [updateActiveProfile]
  );

  const togglePostReaction = useCallback(
    (postId: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? {
                ...p,
                userReacted: !p.userReacted,
                reactions: p.userReacted ? Math.max(0, p.reactions - 1) : p.reactions + 1,
              }
            : p
        ),
      }));
    },
    [updateActiveProfile]
  );

  const addCommunityPost = useCallback(
    (category: CommunityCategory, content: string): { ok: boolean; error?: string } => {
      const trimmed = content.trim();
      if (!trimmed) return { ok: false, error: "Please write a message first." };
      if (ageGroup === "child") {
        return {
          ok: false,
          error: "Children's Kindness Corner is read-only to keep young learners protected.",
        };
      }

      const piiIssue = containsPotentialIdentifyingInfo(trimmed);
      if (piiIssue) {
        return { ok: false, error: piiIssue };
      }

      const handle = getAnonymousHandle(ageGroup, "post");
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: [
          {
            id: `post-${Date.now()}`,
            anonymousAuthor: handle,
            avatarColor: ageGroup === "adult" ? "bg-teal-700" : "bg-indigo-600",
            category,
            content: trimmed,
            reactions: 0,
            userReacted: false,
            commentCount: 0,
            timestamp: "Pending Review (Demo)",
            moderationStatus: "pending",
            comments: [],
          },
          ...prev.communityPosts,
        ],
        badges: prev.badges.map((b) =>
          b.title === "Community Contributor" && !b.earned
            ? { ...b, earned: true, earnedDate: "Today" }
            : b
        ),
      }));

      return { ok: true };
    },
    [ageGroup, updateActiveProfile]
  );

  const addCommunityComment = useCallback(
    (postId: string, text: string): { ok: boolean; error?: string } => {
      const trimmed = text.trim();
      if (!trimmed) return { ok: false, error: "Reply cannot be empty." };
      if (ageGroup === "child") {
        return { ok: false, error: "Comments are disabled in the protected children's space." };
      }
      const piiIssue = containsPotentialIdentifyingInfo(trimmed);
      if (piiIssue) return { ok: false, error: piiIssue };

      const author = getAnonymousHandle(ageGroup, "comment");
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? {
                ...p,
                commentCount: p.commentCount + 1,
                comments: [
                  ...p.comments,
                  {
                    id: `c-${Date.now()}`,
                    author,
                    text: trimmed,
                    timestamp: "Just now (Demo)",
                  },
                ],
              }
            : p
        ),
      }));
      return { ok: true };
    },
    [ageGroup, updateActiveProfile]
  );

  const reportCommunityPost = useCallback(
    (postId: string, reason = "Flagged by community member for safety review") => {
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? { ...p, reported: true, reportReason: reason, moderationStatus: "flagged" }
            : p
        ),
      }));
    },
    [updateActiveProfile]
  );

  const moderateCommunityPost = useCallback(
    (
      targetAgeGroup: AgeGroup,
      postId: string,
      decision: "approved" | "removed",
      note: string
    ) => {
      let excerpt = "";
      updateProfileForGroup(targetAgeGroup, (prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) => {
          if (p.id !== postId) return p;
          excerpt = p.content.slice(0, 64) + (p.content.length > 64 ? "..." : "");
          return {
            ...p,
            moderationStatus: decision,
            reported: decision === "approved" ? false : p.reported,
          };
        }),
      }));

      setModeratorLogs((prev) => [
        {
          id: `mod-${Date.now()}`,
          action: decision === "approved" ? "Approved" : "Removed",
          postId,
          postExcerpt: excerpt || postId,
          note: note.trim() || (decision === "approved" ? "Cleared by moderator" : "Removed for safety"),
          timestamp: "Just now (Demo)",
        },
        ...prev,
      ]);
    },
    [updateProfileForGroup]
  );

  const updateSmsPreferences = useCallback(
    (updates: Partial<DailySmsMessage>) => {
      updateActiveProfile((prev) => {
        const nextSms = { ...prev.dailySms, ...updates };
        if (updates.subscriptionStatus === "active") {
          nextSms.enrolled = true;
          nextSms.deliveryStatus = "Delivered (Simulated)";
        } else if (updates.subscriptionStatus === "paused") {
          nextSms.enrolled = false;
          nextSms.deliveryStatus = "Paused";
        } else if (updates.subscriptionStatus === "unsubscribed") {
          nextSms.enrolled = false;
          nextSms.deliveryStatus = "Unsubscribed";
        }
        return {
          ...prev,
          dailySms: nextSms,
        };
      });
    },
    [updateActiveProfile]
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      }));
    },
    [updateActiveProfile]
  );

  const markAllNotificationsRead = useCallback(() => {
    updateActiveProfile((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [updateActiveProfile]);

  const toggleEventRsvp = useCallback(
    (eventId: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        events: prev.events.map((ev) =>
          ev.id === eventId ? { ...ev, rsvped: !ev.rsvped } : ev
        ),
      }));
    },
    [updateActiveProfile]
  );

  const submitVoluntarySupportRequest = useCallback(
    (
      topic: string,
      preferredChannel: VoluntarySupportRequest["preferredChannel"],
      note: string
    ) => {
      updateActiveProfile((prev) => ({
        ...prev,
        voluntarySupportRequests: [
          {
            id: `sup-${Date.now()}`,
            topic,
            preferredChannel,
            note: note.trim() || "Learner-initiated discreet guidance request",
            createdAt: "Just now (Local Demo)",
          },
          ...prev.voluntarySupportRequests,
        ],
      }));
    },
    [updateActiveProfile]
  );

  const sendTutorMessage = useCallback(
    (text: string, lessonContextTitle?: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const ragResult = ragEngine.generateResponse({
        query: trimmed,
        ageGroup,
        language: accessibility.language,
        lessonTitle: lessonContextTitle,
        simpleLanguageMode: accessibility.simpleLanguageMode,
        isOnline,
      });

      const userMsg: TutorMessage = {
        id: `u-${Date.now()}`,
        sender: "user",
        text: trimmed,
        timestamp: "Just now",
        sourceMode: ragResult.modeLabel,
        language: accessibility.language,
        lessonContextTitle,
      };

      const replyMsg: TutorMessage = {
        id: `t-${Date.now() + 1}`,
        sender: "tutor",
        text: ragResult.answerText,
        timestamp: "Just now",
        sourceMode: ragResult.modeLabel,
        language: accessibility.language,
        lessonContextTitle,
        sources: ragResult.sources,
        unavailableNotice: ragResult.unavailableNotice,
      };

      setTutorByAge((prev) => {
        const updated = [...prev[ageGroup], userMsg, replyMsg];
        try {
          localStorage.setItem(getTutorStorageKey(ageGroup), JSON.stringify(updated));
        } catch {
          // Ignore
        }
        return { ...prev, [ageGroup]: updated };
      });
    },
    [accessibility.language, accessibility.simpleLanguageMode, ageGroup, isOnline]
  );

  const resetTutorChat = useCallback(() => {
    const active = profilesByAge[ageGroup];
    const initial = [buildInitialTutorGreeting(active, isOnline)];
    setTutorByAge((prev) => {
      try {
        localStorage.setItem(getTutorStorageKey(ageGroup), JSON.stringify(initial));
      } catch {
        // Ignore
      }
      return { ...prev, [ageGroup]: initial };
    });
  }, [ageGroup, isOnline, profilesByAge]);

  const logout = useCallback(() => {
    setIsLoggedOut(true);
  }, []);

  const signInAsAgeGroup = useCallback((group: AgeGroup) => {
    setMobileMenuOpen(false);
    setPendingAgeTarget(group);
  }, []);

  const resetCurrentAgeDemoData = useCallback(() => {
    const fresh = getInitialProfileForAge(ageGroup);
    persistProfile(ageGroup, fresh);
    setProfilesByAge((prev) => ({ ...prev, [ageGroup]: fresh }));
    const initialTutor = [buildInitialTutorGreeting(fresh, isOnline)];
    try {
      localStorage.setItem(getTutorStorageKey(ageGroup), JSON.stringify(initialTutor));
    } catch {
      // Ignore
    }
    setTutorByAge((prev) => ({
      ...prev,
      [ageGroup]: initialTutor,
    }));
  }, [ageGroup, isOnline, persistProfile]);

  const allCommunityPostsForModerator = useMemo(
    () =>
      (["teen", "adult", "child"] as AgeGroup[]).flatMap((grp) =>
        profilesByAge[grp].communityPosts.map((post) => ({
          ageGroup: grp,
          post,
        }))
      ),
    [profilesByAge]
  );

  const value = useMemo<SafeStepsContextValue>(
    () => ({
      ageGroup,
      profile: profilesByAge[ageGroup],
      allCommunityPostsForModerator,
      moderatorLogs,
      accessibility,
      parentEducator,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      pendingAgeTarget,
      tutorMessages: tutorByAge[ageGroup],
      setAgeGroup,
      cancelAgeSwitch,
      confirmAgeSwitchWithPasscode,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      setSearchQuery,
      updateAccessibility,
      updateParentEducator,
      completeLessonQuiz,
      updateLessonProgress,
      savePrivateReflection,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      moderateCommunityPost,
      updateSmsPreferences,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      submitVoluntarySupportRequest,
      sendTutorMessage,
      resetTutorChat,
      logout,
      signInAsAgeGroup,
      resetCurrentAgeDemoData,
    }),
    [
      ageGroup,
      profilesByAge,
      allCommunityPostsForModerator,
      moderatorLogs,
      accessibility,
      parentEducator,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      pendingAgeTarget,
      tutorByAge,
      setAgeGroup,
      cancelAgeSwitch,
      confirmAgeSwitchWithPasscode,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      updateAccessibility,
      updateParentEducator,
      completeLessonQuiz,
      updateLessonProgress,
      savePrivateReflection,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      moderateCommunityPost,
      updateSmsPreferences,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      submitVoluntarySupportRequest,
      sendTutorMessage,
      resetTutorChat,
      logout,
      signInAsAgeGroup,
      resetCurrentAgeDemoData,
    ]
  );

  return <SafeStepsContext.Provider value={value}>{children}</SafeStepsContext.Provider>;
}

export function useSafeSteps() {
  const ctx = useContext(SafeStepsContext);
  if (!ctx) {
    throw new Error("useSafeSteps must be used inside SafeStepsProvider");
  }
  return ctx;
}
