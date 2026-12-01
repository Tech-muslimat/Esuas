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
import {
  AgeGroup,
  AgeGroupProfile,
  DailySmsMessage,
  LessonItem,
  TutorMessage,
} from "@/types/dashboard";

const STORAGE_KEY_PREFIX = "safesteps_isolated_profile_v1_";
const ACTIVE_AGE_KEY = "safesteps_active_age_group_v1";
const THEME_KEY = "safesteps_theme_v1";

interface SafeStepsContextValue {
  ageGroup: AgeGroup;
  profile: AgeGroupProfile;
  isDark: boolean;
  isOnline: boolean;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
  isLoggedOut: boolean;
  tutorMessages: TutorMessage[];
  setAgeGroup: (next: AgeGroup) => void;
  toggleTheme: () => void;
  toggleOnlineMode: () => void;
  toggleSidebarCollapsed: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchQuery: (q: string) => void;
  completeLessonQuiz: (lessonId: string) => { unlockedNextId: string | null; xpGained: number };
  updateLessonProgress: (lessonId: string, percent: number) => void;
  togglePostReaction: (postId: string) => void;
  addCommunityPost: (category: string, content: string) => void;
  addCommunityComment: (postId: string, text: string) => void;
  reportCommunityPost: (postId: string) => void;
  updateSmsPreferences: (updates: Partial<DailySmsMessage>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleEventRsvp: (eventId: string) => void;
  sendTutorMessage: (text: string) => void;
  resetTutorChat: () => void;
  logout: () => void;
  signInAsAgeGroup: (group: AgeGroup) => void;
  resetCurrentAgeDemoData: () => void;
}

const SafeStepsContext = createContext<SafeStepsContextValue | null>(null);

function getStorageKey(group: AgeGroup): string {
  return `${STORAGE_KEY_PREFIX}${group}`;
}

function buildInitialTutorGreeting(profile: AgeGroupProfile, isOnline: boolean): TutorMessage {
  const mode: TutorMessage["sourceMode"] = isOnline ? "Online Demo" : "Offline RAG Demo";
  if (profile.ageGroup === "child") {
    return {
      id: "tutor-welcome-child",
      sender: "tutor",
      text: `Hi ${profile.learnerFirstName}! I'm ${profile.mascotName}, your friendly safety guide. Ask me anything about safe helpers, kind friends, or body rules! (Demo response — not a live clinical or emergency service.)`,
      timestamp: "Just now",
      sourceMode: mode,
    };
  }
  if (profile.ageGroup === "adult") {
    return {
      id: "tutor-welcome-adult",
      sender: "tutor",
      text: `Hello ${profile.learnerFirstName}. I'm ${profile.mascotName}, your Safe Steps learning companion. Ask about Ethiopian legal protections, GBV prevention frameworks, or survivor-centered support pathways. (Demo preview powered by simulated local knowledge cards.)`,
      timestamp: "Just now",
      sourceMode: mode,
    };
  }
  return {
    id: "tutor-welcome-teen",
    sender: "tutor",
    text: `Hey ${profile.learnerFirstName}! I'm ${profile.mascotName}, your Safe Steps companion. Ask me about consent, cyber safety, peer pressure, or supporting a friend—even offline. (Demo preview — responses are simulated locally.)`,
    timestamp: "Just now",
    sourceMode: mode,
  };
}

function generateAgeAdaptedDemoReply(
  ageGroup: AgeGroup,
  prompt: string,
  isOnline: boolean
): string {
  const lower = prompt.toLowerCase();
  const prefix = isOnline
    ? "[Demo AI Preview]"
    : "[Demo Offline RAG Preview — Local Knowledge Pack]";

  if (ageGroup === "child") {
    if (lower.includes("secret") || lower.includes("surprise")) {
      return `${prefix} A happy surprise makes people smile soon, like a birthday gift! An unsafe secret makes you feel worried or told "never tell your parents." Always tell a safe grown-up if someone asks you to keep an unsafe secret.`;
    }
    if (lower.includes("helper") || lower.includes("scared") || lower.includes("lost")) {
      return `${prefix} Your safe helpers are grown-ups who care for you—like your parents, grandparents, aunties, or school teacher. If the first helper is busy, keep telling another helper until someone listens!`;
    }
    return `${prefix} Great question! Remember: you are the boss of your body, kind words keep play safe, and you can always talk to a safe grown-up whenever something feels confusing.`;
  }

  if (ageGroup === "adult") {
    if (lower.includes("35") || lower.includes("constitution") || lower.includes("law")) {
      return `${prefix} Article 35 of the FDRE Constitution affirms equal rights for women in marriage, property, inheritance, and employment, and obligates the state to eliminate harmful laws and customs. Under the Revised Family Code, 18 is the minimum legal age for marriage. (Educational overview, not formal legal advice.)`;
    }
    if (lower.includes("disclos") || lower.includes("survivor") || lower.includes("support")) {
      return `${prefix} A survivor-centered first response focuses on listening without blame, safeguarding confidentiality, respecting the survivor's autonomy, and offering verified local medical or One-Stop Center referral options.`;
    }
    if (lower.includes("economic") || lower.includes("emotion")) {
      return `${prefix} Economic abuse (controlling income, blocking employment, or withholding essentials) and psychological coercion are recognized forms of GBV that can trap individuals even without physical violence.`;
    }
    return `${prefix} Thank you for raising that topic. Effective community prevention combines clear legal literacy, challenging harmful norms, and ensuring confidential, verified support pathways exist locally.`;
  }

  // Teenager (11-17)
  if (lower.includes("password") || lower.includes("cyber") || lower.includes("online") || lower.includes("photo")) {
    return `${prefix} Healthy friendships and relationships never demand your passwords, location tracking, or private photos. If someone pressures you online, stop replying, save screenshots safely, block them, and tell a trusted adult or school counselor.`;
  }
  if (lower.includes("consent") || lower.includes("boundary")) {
    return `${prefix} Consent means an enthusiastic, pressure-free 'yes'—and anyone can change their mind at any moment. Silence, fear, or feeling pressured is never consent.`;
  }
  if (lower.includes("friend") || lower.includes("harass") || lower.includes("peer")) {
    return `${prefix} Supporting a classmate starts with checking in privately ('Are you okay? How can I help?') and using safe bystander steps: distract, bring in a trusted teacher, or walk with them away from the situation.`;
  }
  return `${prefix} Good question! Building strong personal and digital boundaries takes practice. Whether offline or online, you always have the right to say 'no' and connect with a trusted adult if something crosses the line.`;
}

export function SafeStepsProvider({ children }: { children: React.ReactNode }) {
  // Default to teenager profile ("Alex") as requested
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>("teen");
  const [profilesByAge, setProfilesByAge] = useState<Record<AgeGroup, AgeGroupProfile>>(() => ({
    child: getInitialProfileForAge("child"),
    teen: getInitialProfileForAge("teen"),
    adult: getInitialProfileForAge("adult"),
  }));
  const [isDark, setIsDark] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  // Isolated tutor history per age group so switching never leaks another group's conversation
  const [tutorByAge, setTutorByAge] = useState<Record<AgeGroup, TutorMessage[]>>(() => ({
    child: [buildInitialTutorGreeting(AGE_PROFILES.child, true)],
    teen: [buildInitialTutorGreeting(AGE_PROFILES.teen, true)],
    adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, true)],
  }));

  // Hydrate persisted isolated state on mount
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

      (["child", "teen", "adult"] as AgeGroup[]).forEach((group) => {
        const raw = localStorage.getItem(getStorageKey(group));
        if (raw) {
          const parsed = JSON.parse(raw) as AgeGroupProfile;
          if (parsed && parsed.ageGroup === group) {
            setProfilesByAge((prev) => ({ ...prev, [group]: parsed }));
          }
        }
      });
    } catch {
      // Fallback safely to defaults if storage unavailable
    }
  }, []);

  const persistProfile = useCallback((group: AgeGroup, nextProfile: AgeGroupProfile) => {
    try {
      localStorage.setItem(getStorageKey(group), JSON.stringify(nextProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const updateActiveProfile = useCallback(
    (updater: (prev: AgeGroupProfile) => AgeGroupProfile) => {
      setProfilesByAge((prevMap) => {
        const updated = updater(prevMap[ageGroup]);
        persistProfile(ageGroup, updated);
        return { ...prevMap, [ageGroup]: updated };
      });
    },
    [ageGroup, persistProfile]
  );

  const setAgeGroup = useCallback((next: AgeGroup) => {
    setAgeGroupState(next);
    setSearchQuery("");
    setMobileMenuOpen(false);
    setIsLoggedOut(false);
    try {
      localStorage.setItem(ACTIVE_AGE_KEY, next);
    } catch {
      // Ignore
    }
  }, []);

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
            return { ...lesson, status: "current", progressPercent: Math.max(lesson.progressPercent, 10) };
          }
          return lesson;
        });

        const newXp = current.xpTotal + xpGained;
        const newLevel = newXp >= current.xpToNextLevel ? current.level + 1 : current.level;
        const newNextLevel =
          newXp >= current.xpToNextLevel ? current.xpToNextLevel + 400 : current.xpToNextLevel;

        const updatedBadges = current.badges.map((b) => {
          if (b.id.endsWith("-3") && !b.earned && updatedLessons.filter((l) => l.status === "completed").length >= 2) {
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
    (category: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      const anonSuffix = Math.floor(10 + Math.random() * 89);
      const handle =
        ageGroup === "child"
          ? `KindStar${anonSuffix}`
          : ageGroup === "adult"
          ? `CivicVoice${anonSuffix}`
          : `BrightLeaf${anonSuffix}`;

      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: [
          {
            id: `post-${Date.now()}`,
            anonymousAuthor: handle,
            avatarColor: ageGroup === "adult" ? "bg-teal-700" : "bg-indigo-600",
            category,
            content: trimmed,
            reactions: 1,
            userReacted: true,
            commentCount: 0,
            timestamp: "Just now (Demo)",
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
    },
    [ageGroup, updateActiveProfile]
  );

  const addCommunityComment = useCallback(
    (postId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const anonSuffix = Math.floor(10 + Math.random() * 89);
      const author =
        ageGroup === "child"
          ? `HelperOwl${anonSuffix}`
          : ageGroup === "adult"
          ? `CommunityPeer${anonSuffix}`
          : `KindRiver${anonSuffix}`;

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
    },
    [ageGroup, updateActiveProfile]
  );

  const reportCommunityPost = useCallback(
    (postId: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId ? { ...p, reported: true } : p
        ),
      }));
    },
    [updateActiveProfile]
  );

  const updateSmsPreferences = useCallback(
    (updates: Partial<DailySmsMessage>) => {
      updateActiveProfile((prev) => ({
        ...prev,
        dailySms: { ...prev.dailySms, ...updates },
      }));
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

  const sendTutorMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const mode: TutorMessage["sourceMode"] = isOnline ? "Online Demo" : "Offline RAG Demo";
      const userMsg: TutorMessage = {
        id: `u-${Date.now()}`,
        sender: "user",
        text: trimmed,
        timestamp: "Just now",
        sourceMode: mode,
      };
      const replyMsg: TutorMessage = {
        id: `t-${Date.now() + 1}`,
        sender: "tutor",
        text: generateAgeAdaptedDemoReply(ageGroup, trimmed, isOnline),
        timestamp: "Just now",
        sourceMode: mode,
      };

      setTutorByAge((prev) => ({
        ...prev,
        [ageGroup]: [...prev[ageGroup], userMsg, replyMsg],
      }));
    },
    [ageGroup, isOnline]
  );

  const resetTutorChat = useCallback(() => {
    const active = profilesByAge[ageGroup];
    setTutorByAge((prev) => ({
      ...prev,
      [ageGroup]: [buildInitialTutorGreeting(active, isOnline)],
    }));
  }, [ageGroup, isOnline, profilesByAge]);

  const logout = useCallback(() => {
    setIsLoggedOut(true);
  }, []);

  const signInAsAgeGroup = useCallback(
    (group: AgeGroup) => {
      setAgeGroup(group);
      setIsLoggedOut(false);
    },
    [setAgeGroup]
  );

  const resetCurrentAgeDemoData = useCallback(() => {
    const fresh = getInitialProfileForAge(ageGroup);
    persistProfile(ageGroup, fresh);
    setProfilesByAge((prev) => ({ ...prev, [ageGroup]: fresh }));
    setTutorByAge((prev) => ({
      ...prev,
      [ageGroup]: [buildInitialTutorGreeting(fresh, isOnline)],
    }));
  }, [ageGroup, isOnline, persistProfile]);

  const value = useMemo<SafeStepsContextValue>(
    () => ({
      ageGroup,
      profile: profilesByAge[ageGroup],
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      tutorMessages: tutorByAge[ageGroup],
      setAgeGroup,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      setSearchQuery,
      completeLessonQuiz,
      updateLessonProgress,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      updateSmsPreferences,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      sendTutorMessage,
      resetTutorChat,
      logout,
      signInAsAgeGroup,
      resetCurrentAgeDemoData,
    }),
    [
      ageGroup,
      profilesByAge,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      tutorByAge,
      setAgeGroup,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      completeLessonQuiz,
      updateLessonProgress,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      updateSmsPreferences,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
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
