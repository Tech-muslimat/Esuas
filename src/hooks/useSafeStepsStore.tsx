"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { NextIntlClientProvider } from "next-intl";
import { AGE_PROFILES, getInitialProfileForAge } from "@/data";
import { getLessonsForChildPath } from "@/data/child-paths";
import {
  detectBrowserLocale,
  getMessages,
  languageToLocale,
  LOCALE_STORAGE_KEY,
  localeToLanguage,
  normalizeSupportedLanguage,
} from "@/lib/i18n";
import { ragEngine } from "@/lib/rag/retriever";
import { evaluateSafetyQuizUncertainty } from "@/lib/safety-rules";
import {
  buildInitialTutorGreeting,
  containsPotentialIdentifyingInfo,
  DEFAULT_ACCESSIBILITY,
  DEFAULT_PARENT_EDUCATOR,
  getAnonymousHandle,
  INITIAL_FAMILY_MISSIONS,
  INITIAL_MODERATOR_LOGS,
} from "@/stores/safesteps-helpers";
import {
  AccessibilitySettings,
  AdultTrack,
  AgeGroup,
  AgeGroupProfile,
  BadgeItem,
  ChildAgeBand,
  ChildAvatarId,
  ChildLearningPath,
  ChildProgressRecord,
  CommunityCategory,
  DemoRegistrationInput,
  EthiopianRegion,
  FamilyMission,
  LessonItem,
  LessonStatus,
  LocaleCode,
  ManagedChildProfile,
  ModeratorLogEntry,
  ParentEducatorSettings,
  RegisteredDemoAccount,
  SafetyCoachingAlert,
  SafetyTopicFlag,
  TutorMessage,
  VoluntarySupportRequest,
} from "@/types/dashboard";

const STORAGE_KEY_PREFIX = "safesteps_isolated_profile_v2_";
const ACTIVE_AGE_KEY = "safesteps_active_age_group_v1";
const ADULT_TRACK_KEY = "safesteps_adult_track_v1";
const REGISTERED_ACCOUNTS_KEY = "safesteps_registered_accounts_v1";
const MANAGED_CHILDREN_KEY = "safesteps_managed_children_v1";
const ACTIVE_CHILD_ID_KEY = "safesteps_active_child_id_v1";
const CHILD_PROGRESS_BY_ID_KEY = "safesteps_child_progress_by_id_v1";
const THEME_KEY = "safesteps_theme_v1";
const ACCESSIBILITY_KEY = "safesteps_accessibility_v1";
const PARENT_KEY = "safesteps_parent_educator_v1";
const TUTOR_KEY_PREFIX = "safesteps_isolated_tutor_v2_";
const TEEN_REGION_KEY = "safesteps_teen_region_v1";

function mergeSeedLessonsWithSaved(
  seedLessons: LessonItem[],
  savedLessons: LessonItem[] | undefined
): LessonItem[] {
  if (!Array.isArray(savedLessons) || savedLessons.length === 0) {
    return seedLessons;
  }
  const savedById = new Map(savedLessons.map((l) => [l.id, l]));
  return seedLessons.map((seed) => {
    const saved = savedById.get(seed.id);
    if (!saved) return seed;
    return {
      ...seed,
      status: saved.status,
      progressPercent: saved.progressPercent,
    };
  });
}

interface SafeStepsContextValue {
  ageGroup: AgeGroup;
  adultTrack: AdultTrack | null;
  selectedTeenRegion: EthiopianRegion;
  profile: AgeGroupProfile;
  allCommunityPostsForModerator: {
    ageGroup: AgeGroup;
    post: AgeGroupProfile["communityPosts"][number];
  }[];
  moderatorLogs: ModeratorLogEntry[];
  accessibility: AccessibilitySettings;
  locale: LocaleCode;
  setLocale: (next: LocaleCode) => void;
  parentEducator: ParentEducatorSettings;
  familyMissions: FamilyMission[];
  safetyAlerts: SafetyCoachingAlert[];
  missedTopicCounts: Record<SafetyTopicFlag, number>;
  isDark: boolean;
  isOnline: boolean;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
  isLoggedOut: boolean;
  pendingAgeTarget: AgeGroup | null;
  tutorMessages: TutorMessage[];
  isTutorResponding: boolean;
  registeredAccounts: RegisteredDemoAccount[];
  managedChildren: ManagedChildProfile[];
  activeChildId: string | null;
  activeChild: ManagedChildProfile | null;
  childProgressById: Record<string, ChildProgressRecord>;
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
  updateFamilyProfile: (updates: {
    familyNickname: string;
    childAvatarId: ChildAvatarId;
    childAgeBand: ChildAgeBand;
    childPin?: string;
  }) => void;
  recordQuizAttempt: (lessonId: string, selectedAnswers: Record<string, number>) => void;
  toggleMissionComplete: (missionId: string) => void;
  acknowledgeSafetyAlert: (alertId: string) => void;
  completeLessonQuiz: (lessonId: string) => {
    unlockedNextId: string | null;
    xpGained: number;
    candyGained: number;
    completedModuleTitle: string | null;
  };
  childCandySummary: {
    totalCandies: number;
    awardedLessonIds: string[];
    completedModulesCount: number;
    totalModulesCount: number;
  };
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
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleEventRsvp: (eventId: string) => void;
  submitVoluntarySupportRequest: (
    topic: string,
    preferredChannel: VoluntarySupportRequest["preferredChannel"],
    note: string
  ) => void;
  sendTutorMessage: (
    text: string,
    lessonContextTitle?: string
  ) => Promise<TutorMessage | null>;
  resetTutorChat: () => void;
  logout: () => void;
  signInAsAgeGroup: (group: AgeGroup) => void;
  enterLearningPath: (group: AgeGroup, track?: AdultTrack | null) => void;
  selectAdultTrack: (track: AdultTrack) => void;
  setSelectedTeenRegion: (region: EthiopianRegion) => void;
  registerDemoProfile: (input: DemoRegistrationInput) => RegisteredDemoAccount;
  selectActiveChild: (childId: string) => void;
  addManagedChild: (input: {
    nickname: string;
    age: number;
    learningPath?: ChildLearningPath;
    gender?: "prefer_not_to_say" | "girl" | "boy";
    avatarId: ChildAvatarId;
    pin?: string;
  }) => ManagedChildProfile;
  setChildLearningPath: (childId: string, path: ChildLearningPath) => void;
  chooseLegacyChildPath: (path: ChildLearningPath) => void;
  getChildCompletionSummary: (childId: string) => {
    completed: number;
    total: number;
    percent: number;
  };
  resetCurrentAgeDemoData: () => void;
}

const SafeStepsContext = createContext<SafeStepsContextValue | null>(null);

function getStorageKey(group: AgeGroup): string {
  return `${STORAGE_KEY_PREFIX}${group}`;
}

function getTutorStorageKey(group: AgeGroup): string {
  return `${TUTOR_KEY_PREFIX}${group}`;
}

function createInitialChildProgress(path?: ChildLearningPath | null): ChildProgressRecord {
  const statusById: Record<string, LessonStatus> = {
    "child-1": "current",
  };
  const percentById: Record<string, number> = {};
  if (path === "girls") {
    statusById["girl-1"] = "current";
  } else if (path === "boys") {
    statusById["boy-1"] = "current";
  }
  return {
    lessonStatusById: statusById,
    lessonPercentById: percentById,
    xpTotal: 0,
    earnedBadgeIds: [],
    candiesTotal: 0,
    awardedCandyLessonIds: [],
  };
}

function createProgressFromLegacyProfile(
  legacyProfile: AgeGroupProfile,
  path?: ChildLearningPath | null
): ChildProgressRecord {
  const lessonStatusById: Record<string, LessonStatus> = {};
  const lessonPercentById: Record<string, number> = {};
  legacyProfile.lessons.forEach((l) => {
    lessonStatusById[l.id] = l.status;
    lessonPercentById[l.id] = l.progressPercent;
  });
  if (path === "girls" && !lessonStatusById["girl-1"]) {
    lessonStatusById["girl-1"] = "current";
  }
  if (path === "boys" && !lessonStatusById["boy-1"]) {
    lessonStatusById["boy-1"] = "current";
  }

  const moduleGroups = new Map<string, LessonItem[]>();
  legacyProfile.lessons.forEach((l) => {
    const list = moduleGroups.get(l.moduleId) ?? [];
    list.push(l);
    moduleGroups.set(l.moduleId, list);
  });

  const awardedModuleKeys: string[] = [];
  moduleGroups.forEach((groupLessons, modId) => {
    if (groupLessons.length > 0 && groupLessons.every((l) => l.status === "completed")) {
      awardedModuleKeys.push(`mod:${modId}`);
    }
  });

  return {
    lessonStatusById,
    lessonPercentById,
    xpTotal: legacyProfile.xpTotal,
    earnedBadgeIds: legacyProfile.badges.filter((b) => b.earned).map((b) => b.id),
    candiesTotal: awardedModuleKeys.length,
    awardedCandyLessonIds: awardedModuleKeys,
  };
}

function deriveChildCandySummary(
  lessons: LessonItem[],
  progressRecord?: ChildProgressRecord
): {
  totalCandies: number;
  awardedLessonIds: string[];
  completedModulesCount: number;
  totalModulesCount: number;
} {
  const moduleGroups = new Map<string, LessonItem[]>();
  lessons.forEach((l) => {
    const list = moduleGroups.get(l.moduleId) ?? [];
    list.push(l);
    moduleGroups.set(l.moduleId, list);
  });

  const awardedModuleSet = new Set<string>(
    (progressRecord?.awardedCandyLessonIds ?? []).filter((id) => id.startsWith("mod:"))
  );

  let completedModulesCount = 0;
  moduleGroups.forEach((groupLessons, modId) => {
    if (groupLessons.length > 0 && groupLessons.every((l) => l.status === "completed")) {
      completedModulesCount += 1;
      awardedModuleSet.add(`mod:${modId}`);
    }
  });

  const awardedLessonIds = Array.from(awardedModuleSet);
  const totalCandies = awardedLessonIds.length;

  return {
    totalCandies,
    awardedLessonIds,
    completedModulesCount,
    totalModulesCount: moduleGroups.size,
  };
}

function resolveChildLessons(
  path: ChildLearningPath | null | undefined,
  progressRecord: ChildProgressRecord | undefined,
  legacyLessons: LessonItem[]
): LessonItem[] {
  const baseLessons = getLessonsForChildPath(path);
  const legacyById = new Map(legacyLessons.map((l) => [l.id, l]));

  const resolved: LessonItem[] = baseLessons.map((lesson, idx) => {
    if (progressRecord) {
      let status: LessonStatus =
        progressRecord.lessonStatusById[lesson.id] ?? "locked";
      if (
        !progressRecord.lessonStatusById[lesson.id] &&
        (idx === 0 ||
          (path === "girls" && lesson.id === "girl-1") ||
          (path === "boys" && lesson.id === "boy-1"))
      ) {
        status = "current";
      }
      const pct =
        progressRecord.lessonPercentById[lesson.id] ??
        (status === "completed" ? 100 : 0);
      return { ...lesson, status, progressPercent: pct };
    }

    const legacy = legacyById.get(lesson.id);
    if (legacy) {
      return {
        ...lesson,
        status: legacy.status,
        progressPercent: legacy.progressPercent,
      };
    }
    if (
      (path === "girls" && lesson.id === "girl-1") ||
      (path === "boys" && lesson.id === "boy-1")
    ) {
      return { ...lesson, status: "current", progressPercent: 0 };
    }
    return lesson;
  });

  // Ensure sequential transition within each path scope ("shared" vs "girls"/"boys")
  const prevStatusByScope: Record<string, LessonStatus> = {};
  for (let i = 0; i < resolved.length; i++) {
    const scope = resolved[i].learningPathScope ?? "shared";
    if (prevStatusByScope[scope] === "completed" && resolved[i].status === "locked") {
      resolved[i] = { ...resolved[i], status: "current" };
    }
    prevStatusByScope[scope] = resolved[i].status;
  }

  return resolved;
}

export function SafeStepsProvider({ children }: { children: React.ReactNode }) {
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>("child");
  const [adultTrack, setAdultTrack] = useState<AdultTrack | null>(null);
  const [selectedTeenRegion, setSelectedTeenRegionState] =
    useState<EthiopianRegion>("Addis Ababa");
  const [profilesByAge, setProfilesByAge] = useState<Record<AgeGroup, AgeGroupProfile>>(() => ({
    child: getInitialProfileForAge("child"),
    teen: getInitialProfileForAge("teen"),
    adult: getInitialProfileForAge("adult"),
  }));
  const [accessibility, setAccessibility] =
    useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  const [parentEducator, setParentEducator] =
    useState<ParentEducatorSettings>(DEFAULT_PARENT_EDUCATOR);
  const [familyMissions, setFamilyMissions] =
    useState<FamilyMission[]>(INITIAL_FAMILY_MISSIONS);
  const [safetyAlerts, setSafetyAlerts] = useState<SafetyCoachingAlert[]>([]);
  const [missedTopicCounts, setMissedTopicCounts] = useState<
    Record<SafetyTopicFlag, number>
  >({
    unsafe_secrets: 14,
    body_autonomy: 9,
    saying_no: 7,
    respect_protector: 5,
  });
  const [moderatorLogs, setModeratorLogs] =
    useState<ModeratorLogEntry[]>(INITIAL_MODERATOR_LOGS);

  const [isDark, setIsDark] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [pendingAgeTarget, setPendingAgeTarget] = useState<AgeGroup | null>(null);
  const [registeredAccounts, setRegisteredAccounts] = useState<RegisteredDemoAccount[]>([]);
  const [managedChildren, setManagedChildren] = useState<ManagedChildProfile[]>([]);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);
  const [childProgressById, setChildProgressById] = useState<
    Record<string, ChildProgressRecord>
  >({});
  const [isTutorResponding, setIsTutorResponding] = useState(false);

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

      const savedTrack = localStorage.getItem(ADULT_TRACK_KEY) as AdultTrack | null;
      if (savedTrack === "campus-work" || savedTrack === "home-family") {
        setAdultTrack(savedTrack);
      }

      const savedRegion = localStorage.getItem(TEEN_REGION_KEY) as EthiopianRegion | null;
      if (
        savedRegion &&
        ["Addis Ababa", "Amhara", "Oromia", "Afar", "Somali", "Tigray"].includes(savedRegion)
      ) {
        setSelectedTeenRegionState(savedRegion);
      }

      const savedAccounts = localStorage.getItem(REGISTERED_ACCOUNTS_KEY);
      if (savedAccounts) {
        const parsedAccounts = JSON.parse(savedAccounts) as RegisteredDemoAccount[];
        if (Array.isArray(parsedAccounts)) {
          setRegisteredAccounts(parsedAccounts);
        }
      }

      const savedChildren = localStorage.getItem(MANAGED_CHILDREN_KEY);
      if (savedChildren) {
        const parsedChildren = JSON.parse(savedChildren) as ManagedChildProfile[];
        if (Array.isArray(parsedChildren)) {
          setManagedChildren(parsedChildren);
          const savedActiveChildId = localStorage.getItem(ACTIVE_CHILD_ID_KEY);
          if (
            savedActiveChildId &&
            parsedChildren.some((c) => c.id === savedActiveChildId)
          ) {
            setActiveChildId(savedActiveChildId);
          } else if (parsedChildren.length > 0) {
            setActiveChildId(parsedChildren[0].id);
          }
        }
      }

      const savedChildProgress = localStorage.getItem(CHILD_PROGRESS_BY_ID_KEY);
      if (savedChildProgress) {
        const parsedProgress = JSON.parse(savedChildProgress) as Record<
          string,
          ChildProgressRecord
        >;
        if (parsedProgress && typeof parsedProgress === "object") {
          setChildProgressById(parsedProgress);
        }
      }

      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
      const savedA11y = localStorage.getItem(ACCESSIBILITY_KEY);
      if (savedA11y) {
        const parsedA11y = JSON.parse(savedA11y) as Partial<AccessibilitySettings>;
        const resolvedLang = savedLocale
          ? localeToLanguage(savedLocale)
          : normalizeSupportedLanguage(parsedA11y.language);
        setAccessibility({
          ...DEFAULT_ACCESSIBILITY,
          ...parsedA11y,
          language: resolvedLang,
        });
      } else {
        const detectedLocale = savedLocale
          ? languageToLocale(savedLocale)
          : detectBrowserLocale();
        setAccessibility({
          ...DEFAULT_ACCESSIBILITY,
          language: localeToLanguage(detectedLocale),
        });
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
            setProfilesByAge((prev) => ({
              ...prev,
              [group]: {
                ...prev[group],
                ...parsed,
                lessons: mergeSeedLessonsWithSaved(prev[group].lessons, parsed.lessons),
              },
            }));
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

  // Apply font scaling, high-contrast classes, and active locale cleanly on <html>
  const locale = useMemo(
    () => languageToLocale(accessibility.language),
    [accessibility.language]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = "ltr";
    root.classList.remove("a11y-font-large", "a11y-font-xl", "a11y-high-contrast");
    if (accessibility.fontSize === "large") root.classList.add("a11y-font-large");
    if (accessibility.fontSize === "xl") root.classList.add("a11y-font-xl");
    if (accessibility.highContrast) root.classList.add("a11y-high-contrast");
  }, [accessibility.fontSize, accessibility.highContrast, locale]);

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
      if (!pendingAgeTarget || !parentEducator.pinConfigured) return false;
      const expected =
        parentEducator.agePasscodes?.[pendingAgeTarget] ||
        parentEducator.guardianPasscode;
      if (expected && code.trim() === expected) {
        applyAgeGroupSwitch(pendingAgeTarget);
        return true;
      }
      return false;
    },
    [
      applyAgeGroupSwitch,
      parentEducator.agePasscodes,
      parentEducator.guardianPasscode,
      parentEducator.pinConfigured,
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
      const normalizedLang = updates.language
        ? normalizeSupportedLanguage(updates.language)
        : prev.language;
      const next = { ...prev, ...updates, language: normalizedLang };
      try {
        localStorage.setItem(ACCESSIBILITY_KEY, JSON.stringify(next));
        localStorage.setItem(LOCALE_STORAGE_KEY, languageToLocale(normalizedLang));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const setLocale = useCallback(
    (nextLocale: LocaleCode) => {
      updateAccessibility({ language: localeToLanguage(nextLocale) });
    },
    [updateAccessibility]
  );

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

  const activeChild = useMemo(
    () => managedChildren.find((c) => c.id === activeChildId) ?? null,
    [activeChildId, managedChildren]
  );

  const activeChildProfile = useMemo<AgeGroupProfile>(() => {
    const base = profilesByAge.child;

    const buildModuleBadges = (lessons: LessonItem[], baseBadges: BadgeItem[]) => {
      const moduleMap = new Map<string, { title: string; lessons: LessonItem[] }>();
      lessons.forEach((l) => {
        const entry = moduleMap.get(l.moduleId) ?? { title: l.moduleTitle, lessons: [] };
        entry.lessons.push(l);
        moduleMap.set(l.moduleId, entry);
      });

      const moduleBadges: BadgeItem[] = [];
      moduleMap.forEach((entry, modId) => {
        if (entry.lessons.length > 0 && entry.lessons.every((l) => l.status === "completed")) {
          moduleBadges.push({
            id: `mod-badge-${modId}`,
            title: `${entry.title.replace(/^Module \d+:\s*/i, "")} Star`,
            description: `Completed all lessons in ${entry.title}.`,
            earned: true,
            earnedDate: "Unlocked",
            iconName: "award",
            xpBonus: 50,
          });
        }
      });
      return [...baseBadges, ...moduleBadges];
    };

    if (!activeChild) {
      const mergedLessons = resolveChildLessons(null, undefined, base.lessons);
      return {
        ...base,
        lessons: mergedLessons,
        badges: buildModuleBadges(mergedLessons, base.badges),
      };
    }

    const progressRecord = childProgressById[activeChild.id];
    const resolvedLessons = resolveChildLessons(
      activeChild.learningPath,
      progressRecord,
      base.lessons
    );
    const xpTotal = progressRecord ? progressRecord.xpTotal : base.xpTotal;
    const earnedSet = new Set(
      progressRecord
        ? progressRecord.earnedBadgeIds
        : base.badges.filter((b) => b.earned).map((b) => b.id)
    );
    const completedCount = resolvedLessons.filter((l) => l.status === "completed").length;

    const updatedBaseBadges = base.badges.map((b) => ({
      ...b,
      earned: earnedSet.has(b.id) || (b.id === "cb-3" && completedCount >= 2),
    }));

    return {
      ...base,
      displayName: activeChild.nickname,
      learnerFirstName: activeChild.nickname,
      avatarInitials: activeChild.nickname.slice(0, 2).toUpperCase(),
      ageRangeLabel: `Ages ${activeChild.ageBand}`,
      xpTotal,
      level: Math.max(1, Math.floor(xpTotal / 250) + 1),
      xpToNextLevel: (Math.floor(xpTotal / 250) + 1) * 250,
      lessons: resolvedLessons,
      badges: buildModuleBadges(resolvedLessons, updatedBaseBadges),
    };
  }, [activeChild, childProgressById, profilesByAge.child]);

  const childCandySummary = useMemo(
    () =>
      deriveChildCandySummary(
        activeChildProfile.lessons,
        activeChild ? childProgressById[activeChild.id] : undefined
      ),
    [activeChild, activeChildProfile.lessons, childProgressById]
  );

  const activeAdultProfile = useMemo<AgeGroupProfile>(() => {
    const base = profilesByAge.adult;
    const effectiveTrack = adultTrack ?? "campus-work";
    const filteredLessons = base.lessons.filter((l) => {
      const scope = l.adultTrackScope ?? "shared";
      return scope === "shared" || scope === effectiveTrack;
    });
    return {
      ...base,
      lessons: filteredLessons,
    };
  }, [adultTrack, profilesByAge.adult]);

  const activeProfile =
    ageGroup === "child"
      ? activeChildProfile
      : ageGroup === "adult"
      ? activeAdultProfile
      : profilesByAge[ageGroup];

  const persistChildProgressMap = useCallback(
    (nextMap: Record<string, ChildProgressRecord>) => {
      try {
        localStorage.setItem(CHILD_PROGRESS_BY_ID_KEY, JSON.stringify(nextMap));
      } catch {
        // Ignore
      }
    },
    []
  );

  const persistManagedChildren = useCallback((nextChildren: ManagedChildProfile[]) => {
    try {
      localStorage.setItem(MANAGED_CHILDREN_KEY, JSON.stringify(nextChildren));
    } catch {
      // Ignore
    }
  }, []);

  const completeLessonQuiz = useCallback(
    (lessonId: string) => {
      let unlockedNextId: string | null = null;
      let xpGained = 0;
      let candyGained = 0;
      let completedModuleTitle: string | null = null;

      // Unlock matching Family Mission if this is a child level
      setFamilyMissions((prevMissions) =>
        prevMissions.map((m) => (m.lessonId === lessonId ? { ...m, unlocked: true } : m))
      );

      if (ageGroup === "child" && activeChild) {
        const currentLessons = activeChildProfile.lessons;
        const targetIndex = currentLessons.findIndex((l) => l.id === lessonId);
        if (targetIndex === -1) {
          return {
            unlockedNextId: null,
            xpGained: 0,
            candyGained: 0,
            completedModuleTitle: null,
          };
        }

        const targetLesson = currentLessons[targetIndex];
        const targetScope = targetLesson.learningPathScope ?? "shared";
        const wasAlreadyCompleted = targetLesson.status === "completed";
        xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;

        const existingSnapshot =
          childProgressById[activeChild.id] ??
          createProgressFromLegacyProfile(profilesByAge.child, activeChild.learningPath);
        const moduleKey = `mod:${targetLesson.moduleId}`;
        const existingAwardedSet = new Set(
          (existingSnapshot.awardedCandyLessonIds ?? []).filter((id) =>
            id.startsWith("mod:")
          )
        );

        const nextLesson = currentLessons
          .slice(targetIndex + 1)
          .find((l) => (l.learningPathScope ?? "shared") === targetScope);
        if (nextLesson && nextLesson.status === "locked") {
          unlockedNextId = nextLesson.id;
        }

        const moduleLessons = currentLessons.filter(
          (l) => l.moduleId === targetLesson.moduleId
        );
        const wasModuleAlreadyComplete =
          moduleLessons.length > 0 && moduleLessons.every((l) => l.status === "completed");
        const isModuleNowComplete =
          moduleLessons.length > 0 &&
          moduleLessons.every((l) => l.id === lessonId || l.status === "completed");
        if (!wasModuleAlreadyComplete && isModuleNowComplete) {
          completedModuleTitle = targetLesson.moduleTitle;
        }

        const alreadyAwardedModuleCandy =
          wasModuleAlreadyComplete || existingAwardedSet.has(moduleKey);
        candyGained = isModuleNowComplete && !alreadyAwardedModuleCandy ? 1 : 0;

        setChildProgressById((prevMap) => {
          const existing =
            prevMap[activeChild.id] ??
            createProgressFromLegacyProfile(profilesByAge.child, activeChild.learningPath);
          const nextStatusById: Record<string, LessonStatus> = {
            ...existing.lessonStatusById,
          };
          const nextPercentById: Record<string, number> = {
            ...existing.lessonPercentById,
          };

          currentLessons.forEach((l) => {
            if (!nextStatusById[l.id]) nextStatusById[l.id] = l.status;
            if (nextPercentById[l.id] === undefined) {
              nextPercentById[l.id] = l.progressPercent;
            }
          });

          nextStatusById[lessonId] = "completed";
          nextPercentById[lessonId] = 100;

          if (unlockedNextId) {
            nextStatusById[unlockedNextId] = "current";
            nextPercentById[unlockedNextId] = Math.max(
              nextPercentById[unlockedNextId] ?? 0,
              10
            );
          }

          const completedCount = Object.values(nextStatusById).filter(
            (st) => st === "completed"
          ).length;
          const earnedSet = new Set(existing.earnedBadgeIds);
          if (lessonId === "child-1") earnedSet.add("cb-1");
          if (lessonId === "child-2") earnedSet.add("cb-2");
          if (completedCount >= 2) earnedSet.add("cb-3");
          if (isModuleNowComplete) {
            earnedSet.add(`mod-badge-${targetLesson.moduleId}`);
          }

          const awardedCandySet = new Set(
            (existing.awardedCandyLessonIds ?? []).filter((id) => id.startsWith("mod:"))
          );
          if (isModuleNowComplete) {
            awardedCandySet.add(moduleKey);
          }

          const prevCandies = deriveChildCandySummary(currentLessons, existing).totalCandies;
          const updatedCandies = Math.max(prevCandies + candyGained, awardedCandySet.size);

          const updated: Record<string, ChildProgressRecord> = {
            ...prevMap,
            [activeChild.id]: {
              lessonStatusById: nextStatusById,
              lessonPercentById: nextPercentById,
              xpTotal: existing.xpTotal + xpGained,
              earnedBadgeIds: Array.from(earnedSet),
              candiesTotal: updatedCandies,
              awardedCandyLessonIds: Array.from(awardedCandySet),
            },
          };
          persistChildProgressMap(updated);
          return updated;
        });

        return { unlockedNextId, xpGained, candyGained, completedModuleTitle };
      }

      if (ageGroup === "child") {
        const currentLessons = resolveChildLessons(
          null,
          undefined,
          profilesByAge.child.lessons
        );
        const targetIndex = currentLessons.findIndex((l) => l.id === lessonId);
        if (targetIndex === -1) {
          return {
            unlockedNextId: null,
            xpGained: 0,
            candyGained: 0,
            completedModuleTitle: null,
          };
        }

        const targetLesson = currentLessons[targetIndex];
        const wasAlreadyCompleted = targetLesson.status === "completed";
        xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;

        const nextLesson = currentLessons
          .slice(targetIndex + 1)
          .find((l) => (l.learningPathScope ?? "shared") === "shared");
        if (nextLesson && nextLesson.status === "locked") {
          unlockedNextId = nextLesson.id;
        }

        const moduleLessons = currentLessons.filter(
          (l) => l.moduleId === targetLesson.moduleId
        );
        const wasModuleAlreadyComplete =
          moduleLessons.length > 0 && moduleLessons.every((l) => l.status === "completed");
        const isModuleNowComplete =
          moduleLessons.length > 0 &&
          moduleLessons.every((l) => l.id === lessonId || l.status === "completed");
        if (!wasModuleAlreadyComplete && isModuleNowComplete) {
          completedModuleTitle = targetLesson.moduleTitle;
          candyGained = 1;
        }
      }

      if (ageGroup === "teen" || ageGroup === "adult") {
        const current = profilesByAge[ageGroup];
        const targetIndex = current.lessons.findIndex((l) => l.id === lessonId);
        if (targetIndex !== -1) {
          const targetLesson = current.lessons[targetIndex];
          const wasAlreadyCompleted = targetLesson.status === "completed";
          xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;
          const nextTarget =
            ageGroup === "adult"
              ? current.lessons
                  .slice(targetIndex + 1)
                  .find(
                    (l) =>
                      (l.adultTrackScope ?? "shared") ===
                      (targetLesson.adultTrackScope ?? "shared")
                  )
              : ["teen-1", "teen-2", "teen-3", "teen-4", "teen-5"].includes(
                  targetLesson.id
                )
              ? current.lessons
                  .slice(targetIndex + 1)
                  .find((l) =>
                    ["teen-1", "teen-2", "teen-3", "teen-4", "teen-5"].includes(l.id)
                  )
              : current.lessons
                  .slice(targetIndex + 1)
                  .find((l) => l.moduleId === targetLesson.moduleId);
          if (nextTarget && nextTarget.status === "locked") {
            unlockedNextId = nextTarget.id;
          }
        }
      }

      setProfilesByAge((prevMap) => {
        const current = prevMap[ageGroup];
        const currentLessons =
          ageGroup === "child"
            ? resolveChildLessons(null, undefined, current.lessons)
            : current.lessons;
        const targetIndex = currentLessons.findIndex((l) => l.id === lessonId);
        if (targetIndex === -1) return prevMap;

        const targetLesson = currentLessons[targetIndex];
        const targetScope = targetLesson.learningPathScope ?? "shared";
        const wasAlreadyCompleted = targetLesson.status === "completed";
        xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;
        if (ageGroup === "child") {
          candyGained = wasAlreadyCompleted ? 0 : targetLesson.candyReward ?? 1;
        }

        const nextTarget =
          ageGroup === "child"
            ? currentLessons
                .slice(targetIndex + 1)
                .find((l) => (l.learningPathScope ?? "shared") === targetScope)
            : ageGroup === "adult"
            ? currentLessons
                .slice(targetIndex + 1)
                .find(
                  (l) =>
                    (l.adultTrackScope ?? "shared") ===
                    (targetLesson.adultTrackScope ?? "shared")
                )
            : ["teen-1", "teen-2", "teen-3", "teen-4", "teen-5"].includes(targetLesson.id)
            ? currentLessons
                .slice(targetIndex + 1)
                .find((l) => ["teen-1", "teen-2", "teen-3", "teen-4", "teen-5"].includes(l.id))
            : currentLessons
                .slice(targetIndex + 1)
                .find((l) => l.moduleId === targetLesson.moduleId);

        const nextUnlockTargetId =
          nextTarget && nextTarget.status === "locked" ? nextTarget.id : null;
        if (nextUnlockTargetId) {
          unlockedNextId = nextUnlockTargetId;
        }

        const updatedLessons: LessonItem[] = currentLessons.map((lesson) => {
          if (lesson.id === lessonId) {
            return { ...lesson, status: "completed", progressPercent: 100 };
          }
          if (nextUnlockTargetId && lesson.id === nextUnlockTargetId) {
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

      return { unlockedNextId, xpGained, candyGained, completedModuleTitle };
    },
    [
      activeChild,
      activeChildProfile.lessons,
      ageGroup,
      childProgressById,
      persistChildProgressMap,
      persistProfile,
      profilesByAge,
    ]
  );

  const updateFamilyProfile = useCallback(
    (updates: {
      familyNickname: string;
      childAvatarId: ChildAvatarId;
      childAgeBand: ChildAgeBand;
      childPin?: string;
    }) => {
      const nick = updates.familyNickname.trim() || "Maya";
      const initials = nick.slice(0, 2).toUpperCase();
      updateParentEducator({
        pinConfigured: true,
        familyNickname: nick,
        childAvatarId: updates.childAvatarId,
        childAgeBand: updates.childAgeBand,
        guardianPasscode: updates.childPin ?? parentEducator.guardianPasscode,
        agePasscodes: updates.childPin
          ? {
              child: updates.childPin,
              teen: updates.childPin,
              adult: updates.childPin,
            }
          : parentEducator.agePasscodes,
      });
      updateProfileForGroup("child", (prev) => ({
        ...prev,
        displayName: nick,
        learnerFirstName: nick,
        avatarInitials: initials,
        ageRangeLabel: `Ages ${updates.childAgeBand}`,
      }));
    },
    [
      parentEducator.agePasscodes,
      parentEducator.guardianPasscode,
      updateParentEducator,
      updateProfileForGroup,
    ]
  );

  const recordQuizAttempt = useCallback(
    (lessonId: string, selectedAnswers: Record<string, number>) => {
      const lesson = activeProfile.lessons.find((l) => l.id === lessonId);
      if (!lesson) return;

      // Update anonymous aggregate missed topic counts
      lesson.quiz.forEach((q) => {
        if (q.safetyTopic && selectedAnswers[q.id] !== q.correctIndex) {
          setMissedTopicCounts((prev) => ({
            ...prev,
            [q.safetyTopic!]: (prev[q.safetyTopic!] ?? 0) + 1,
          }));
        }
      });

      // Rule-based uncertainty check (no AI)
      const evalResult = evaluateSafetyQuizUncertainty(lesson.quiz, selectedAnswers);
      if (evalResult.needsParentChat && evalResult.flaggedTopic) {
        setSafetyAlerts((prev) => {
          const alreadyExists = prev.some(
            (a) => a.topic === evalResult.flaggedTopic && !a.acknowledged
          );
          if (alreadyExists) return prev;
          return [
            {
              id: `alert-${Date.now()}`,
              topic: evalResult.flaggedTopic!,
              title: evalResult.coachingTitle,
              tip: evalResult.coachingTip,
              createdAt: "Just now",
              acknowledged: false,
            },
            ...prev,
          ];
        });
      }
    },
    [activeProfile.lessons]
  );

  const toggleMissionComplete = useCallback(
    (missionId: string) => {
      setFamilyMissions((prev) =>
        prev.map((m) => {
          if (m.id !== missionId) return m;
          const nextCompleted = !m.completed;
          updateParentEducator({
            familyStreakWeeks: Math.max(
              0,
              parentEducator.familyStreakWeeks + (nextCompleted ? 1 : -1)
            ),
          });
          return { ...m, completed: nextCompleted };
        })
      );
    },
    [parentEducator.familyStreakWeeks, updateParentEducator]
  );

  const acknowledgeSafetyAlert = useCallback((alertId: string) => {
    setSafetyAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a))
    );
  }, []);

  const updateLessonProgress = useCallback(
    (lessonId: string, percent: number) => {
      if (ageGroup === "child" && activeChild) {
        setChildProgressById((prevMap) => {
          const existing =
            prevMap[activeChild.id] ??
            createProgressFromLegacyProfile(profilesByAge.child, activeChild.learningPath);
          const currentStatus = existing.lessonStatusById[lessonId];
          if (currentStatus === "completed") return prevMap;
          const prevPct = existing.lessonPercentById[lessonId] ?? 0;
          const updated: Record<string, ChildProgressRecord> = {
            ...prevMap,
            [activeChild.id]: {
              ...existing,
              lessonPercentById: {
                ...existing.lessonPercentById,
                [lessonId]: Math.max(prevPct, percent),
              },
            },
          };
          persistChildProgressMap(updated);
          return updated;
        });
        return;
      }

      updateActiveProfile((prev) => {
        const baseList =
          ageGroup === "child"
            ? resolveChildLessons(null, undefined, prev.lessons)
            : prev.lessons;
        return {
          ...prev,
          lessons: baseList.map((l) =>
            l.id === lessonId && l.status !== "completed"
              ? { ...l, progressPercent: Math.max(l.progressPercent, percent) }
              : l
          ),
        };
      });
    },
    [activeChild, ageGroup, persistChildProgressMap, profilesByAge.child, updateActiveProfile]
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
            avatarColor: ageGroup === "adult" ? "bg-secondary" : "bg-primary",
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
    async (
      text: string,
      lessonContextTitle?: string
    ): Promise<TutorMessage | null> => {
      const trimmed = text.trim();
      if (!trimmed) return null;

      const targetAge = ageGroup;
      const targetLanguage = accessibility.language;
      const fallbackMode: TutorMessage["sourceMode"] = isOnline
        ? "Simulated Online Preview"
        : "Simulated Offline RAG";

      const userMsg: TutorMessage = {
        id: `u-${Date.now()}`,
        sender: "user",
        text: trimmed,
        timestamp: "Just now",
        sourceMode: fallbackMode,
        language: targetLanguage,
        lessonContextTitle,
      };

      setTutorByAge((prev) => {
        const updated = [...prev[targetAge], userMsg];
        try {
          localStorage.setItem(getTutorStorageKey(targetAge), JSON.stringify(updated));
        } catch {
          // Ignore
        }
        return { ...prev, [targetAge]: updated };
      });

      setIsTutorResponding(true);
      try {
        let answerText = "";
        let sourceMode: TutorMessage["sourceMode"] = fallbackMode;
        let sources: TutorMessage["sources"] = [];
        let unavailableNotice = false;
        let translatedByHasab = false;

        if (isOnline) {
          try {
            const response = await fetch("/api/hasab/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                query: trimmed,
                ageGroup: targetAge,
                language: targetLanguage,
                lessonTitle: lessonContextTitle,
                simpleLanguageMode: accessibility.simpleLanguageMode,
                isOnline,
              }),
            });

            if (response.ok) {
              const data = (await response.json()) as {
                answerText?: string;
                modeLabel?: TutorMessage["sourceMode"];
                sources?: TutorMessage["sources"];
                unavailableNotice?: boolean;
                translatedByHasab?: boolean;
              };
              if (data.answerText) {
                answerText = data.answerText;
                sourceMode = data.modeLabel ?? "Hasab AI Multilingual";
                sources = data.sources ?? [];
                unavailableNotice = Boolean(data.unavailableNotice);
                translatedByHasab = Boolean(data.translatedByHasab);
              }
            }
          } catch {
            // Fall back cleanly to local RAG below
          }
        }

        if (!answerText) {
          const ragResult = ragEngine.generateResponse({
            query: trimmed,
            ageGroup: targetAge,
            language: targetLanguage,
            lessonTitle: lessonContextTitle,
            simpleLanguageMode: accessibility.simpleLanguageMode,
            isOnline,
          });
          answerText = ragResult.answerText;
          sourceMode = ragResult.modeLabel;
          sources = ragResult.sources;
          unavailableNotice = ragResult.unavailableNotice;
        }

        const replyMsg: TutorMessage = {
          id: `t-${Date.now() + 1}`,
          sender: "tutor",
          text: answerText,
          timestamp: "Just now",
          sourceMode,
          language: targetLanguage,
          lessonContextTitle,
          sources,
          unavailableNotice,
          translatedByHasab,
        };

        setTutorByAge((prev) => {
          const updated = [...prev[targetAge], replyMsg];
          try {
            localStorage.setItem(getTutorStorageKey(targetAge), JSON.stringify(updated));
          } catch {
            // Ignore
          }
          return { ...prev, [targetAge]: updated };
        });

        return replyMsg;
      } finally {
        setIsTutorResponding(false);
      }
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

  const enterLearningPath = useCallback(
    (group: AgeGroup, track: AdultTrack | null = null) => {
      setAgeGroupState(group);
      setAdultTrack(group === "adult" ? track : null);
      setSearchQuery("");
      setMobileMenuOpen(false);
      setIsLoggedOut(false);
      setPendingAgeTarget(null);
      try {
        localStorage.setItem(ACTIVE_AGE_KEY, group);
        if (group === "adult" && track) {
          localStorage.setItem(ADULT_TRACK_KEY, track);
        } else {
          localStorage.removeItem(ADULT_TRACK_KEY);
        }
      } catch {
        // Ignore
      }
    },
    []
  );

  const registerDemoProfile = useCallback(
    (input: DemoRegistrationInput): RegisteredDemoAccount => {
      const nowIso = new Date().toISOString();
      const firstWord = input.displayName.trim().split(/\s+/)[0] || "Learner";
      const initials = firstWord.slice(0, 2).toUpperCase();

      const newChildren: ManagedChildProfile[] = (input.children ?? []).map((ch, idx) => ({
        id: `child-${Date.now()}-${idx}`,
        nickname: ch.nickname.trim().slice(0, 24) || "Learner",
        age: ch.age,
        ageBand: ch.age >= 8 ? "8-10" : "5-7",
        learningPath: ch.learningPath,
        gender: ch.gender,
        avatarId: ch.avatarId,
        createdAt: nowIso,
      }));

      if (newChildren.length > 0) {
        setManagedChildren((prev) => {
          const updated = [...prev, ...newChildren];
          persistManagedChildren(updated);
          return updated;
        });

        setChildProgressById((prevMap) => {
          const nextMap = { ...prevMap };
          newChildren.forEach((child) => {
            nextMap[child.id] = createInitialChildProgress(child.learningPath);
          });
          persistChildProgressMap(nextMap);
          return nextMap;
        });

        const primaryChild = newChildren[0];
        setActiveChildId(primaryChild.id);
        try {
          localStorage.setItem(ACTIVE_CHILD_ID_KEY, primaryChild.id);
        } catch {
          // Ignore
        }

        const pinToUse =
          input.parentPin && /^\d{4}$/.test(input.parentPin) ? input.parentPin : undefined;
        updateParentEducator({
          pinConfigured: Boolean(pinToUse) || parentEducator.pinConfigured,
          familyNickname: primaryChild.nickname,
          childAvatarId: primaryChild.avatarId,
          childAgeBand: primaryChild.ageBand,
          guardianConsentGranted: true,
          ...(pinToUse
            ? {
                guardianPasscode: pinToUse,
                agePasscodes: {
                  ...parentEducator.agePasscodes,
                  child: pinToUse,
                  teen: parentEducator.agePasscodes.teen || pinToUse,
                  adult: parentEducator.agePasscodes.adult || pinToUse,
                },
              }
            : {}),
        });
      } else if (input.ageGroup === "teen" || input.ageGroup === "adult") {
        updateProfileForGroup(input.ageGroup, (prev) => ({
          ...prev,
          displayName: input.displayName.trim() || prev.displayName,
          learnerFirstName: firstWord,
          avatarInitials: initials,
        }));
      }

      const account: RegisteredDemoAccount = {
        id: `reg-${Date.now()}`,
        ageGroup: input.ageGroup,
        adultTrack: input.adultTrack,
        displayName: input.displayName.trim() || "Demo Learner",
        ageLabel: input.ageLabel,
        guardianName: input.guardianName?.trim() || undefined,
        guardianConsentStatus: input.guardianConsentStatus,
        familySpaceName: input.familySpaceName?.trim() || undefined,
        childNicknames:
          newChildren.length > 0 ? newChildren.map((c) => c.nickname) : undefined,
        createdAt: nowIso,
      };

      setRegisteredAccounts((prev) => {
        const updated = [...prev, account];
        try {
          localStorage.setItem(REGISTERED_ACCOUNTS_KEY, JSON.stringify(updated));
        } catch {
          // Ignore
        }
        return updated;
      });

      return account;
    },
    [
      parentEducator.agePasscodes,
      parentEducator.pinConfigured,
      persistChildProgressMap,
      persistManagedChildren,
      updateParentEducator,
      updateProfileForGroup,
    ]
  );

  const selectActiveChild = useCallback(
    (childId: string) => {
      const target = managedChildren.find((c) => c.id === childId);
      if (!target) return;
      setActiveChildId(target.id);
      try {
        localStorage.setItem(ACTIVE_CHILD_ID_KEY, target.id);
      } catch {
        // Ignore
      }
      updateParentEducator({
        familyNickname: target.nickname,
        childAvatarId: target.avatarId,
        childAgeBand: target.ageBand,
      });
    },
    [managedChildren, updateParentEducator]
  );

  const addManagedChild = useCallback(
    (input: {
      nickname: string;
      age: number;
      learningPath?: ChildLearningPath;
      gender?: "prefer_not_to_say" | "girl" | "boy";
      avatarId: ChildAvatarId;
      pin?: string;
    }): ManagedChildProfile => {
      const nowIso = new Date().toISOString();
      const newChild: ManagedChildProfile = {
        id: `child-${Date.now()}`,
        nickname: input.nickname.trim().slice(0, 24) || "Learner",
        age: Math.min(10, Math.max(5, input.age)),
        ageBand: input.age >= 8 ? "8-10" : "5-7",
        learningPath: input.learningPath,
        gender: input.gender,
        avatarId: input.avatarId,
        createdAt: nowIso,
      };

      setManagedChildren((prev) => {
        const updated = [...prev, newChild];
        persistManagedChildren(updated);
        return updated;
      });

      setChildProgressById((prevMap) => {
        const nextMap = {
          ...prevMap,
          [newChild.id]: createInitialChildProgress(newChild.learningPath),
        };
        persistChildProgressMap(nextMap);
        return nextMap;
      });

      if (!activeChildId) {
        setActiveChildId(newChild.id);
        try {
          localStorage.setItem(ACTIVE_CHILD_ID_KEY, newChild.id);
        } catch {
          // Ignore
        }
      }

      if (input.pin && /^\d{4}$/.test(input.pin)) {
        updateParentEducator({
          pinConfigured: true,
          guardianPasscode: input.pin,
          agePasscodes: {
            ...parentEducator.agePasscodes,
            child: input.pin,
          },
        });
      }

      return newChild;
    },
    [
      activeChildId,
      parentEducator.agePasscodes,
      persistChildProgressMap,
      persistManagedChildren,
      updateParentEducator,
    ]
  );

  const setChildLearningPath = useCallback(
    (childId: string, path: ChildLearningPath) => {
      setManagedChildren((prev) => {
        const updated = prev.map((c) =>
          c.id === childId ? { ...c, learningPath: path } : c
        );
        persistManagedChildren(updated);
        return updated;
      });

      setChildProgressById((prevMap) => {
        const existing =
          prevMap[childId] ??
          createProgressFromLegacyProfile(profilesByAge.child, path);
        const nextStatusById: Record<string, LessonStatus> = {
          ...existing.lessonStatusById,
        };
        if (path === "girls" && !nextStatusById["girl-1"]) {
          nextStatusById["girl-1"] = "current";
        }
        if (path === "boys" && !nextStatusById["boy-1"]) {
          nextStatusById["boy-1"] = "current";
        }
        const updated: Record<string, ChildProgressRecord> = {
          ...prevMap,
          [childId]: {
            ...existing,
            lessonStatusById: nextStatusById,
          },
        };
        persistChildProgressMap(updated);
        return updated;
      });
    },
    [persistChildProgressMap, persistManagedChildren, profilesByAge.child]
  );

  const chooseLegacyChildPath = useCallback(
    (path: ChildLearningPath) => {
      const nowIso = new Date().toISOString();
      const nick =
        parentEducator.familyNickname.trim() ||
        profilesByAge.child.learnerFirstName ||
        "Maya";
      const age = parentEducator.childAgeBand === "8-10" ? 9 : 6;
      const newChild: ManagedChildProfile = {
        id: `child-${Date.now()}`,
        nickname: nick.slice(0, 24),
        age,
        ageBand: parentEducator.childAgeBand,
        learningPath: path,
        avatarId: parentEducator.childAvatarId,
        createdAt: nowIso,
      };

      setManagedChildren((prev) => {
        const updated = [...prev, newChild];
        persistManagedChildren(updated);
        return updated;
      });

      setChildProgressById((prevMap) => {
        const updated: Record<string, ChildProgressRecord> = {
          ...prevMap,
          [newChild.id]: createProgressFromLegacyProfile(profilesByAge.child, path),
        };
        persistChildProgressMap(updated);
        return updated;
      });

      setActiveChildId(newChild.id);
      try {
        localStorage.setItem(ACTIVE_CHILD_ID_KEY, newChild.id);
      } catch {
        // Ignore
      }
    },
    [
      parentEducator.childAgeBand,
      parentEducator.childAvatarId,
      parentEducator.familyNickname,
      persistChildProgressMap,
      persistManagedChildren,
      profilesByAge.child,
    ]
  );

  const getChildCompletionSummary = useCallback(
    (childId: string) => {
      const child = managedChildren.find((c) => c.id === childId);
      if (!child) return { completed: 0, total: 1, percent: 0 };
      const lessons = resolveChildLessons(
        child.learningPath,
        childProgressById[child.id],
        profilesByAge.child.lessons
      );
      const completed = lessons.filter((l) => l.status === "completed").length;
      const total = Math.max(1, lessons.length);
      return {
        completed,
        total,
        percent: Math.round((completed / total) * 100),
      };
    },
    [childProgressById, managedChildren, profilesByAge.child.lessons]
  );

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

  const selectAdultTrack = useCallback((track: AdultTrack) => {
    setAdultTrack(track);
    try {
      localStorage.setItem(ADULT_TRACK_KEY, track);
    } catch {
      // Ignore
    }
  }, []);

  const setSelectedTeenRegion = useCallback((region: EthiopianRegion) => {
    setSelectedTeenRegionState(region);
    try {
      localStorage.setItem(TEEN_REGION_KEY, region);
    } catch {
      // Ignore
    }
  }, []);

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
      adultTrack,
      selectedTeenRegion,
      profile: activeProfile,
      allCommunityPostsForModerator,
      moderatorLogs,
      accessibility,
      locale,
      setLocale,
      parentEducator,
      familyMissions,
      safetyAlerts,
      missedTopicCounts,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      pendingAgeTarget,
      tutorMessages: tutorByAge[ageGroup],
      isTutorResponding,
      registeredAccounts,
      managedChildren,
      activeChildId,
      activeChild,
      childProgressById,
      childCandySummary,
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
      updateFamilyProfile,
      recordQuizAttempt,
      toggleMissionComplete,
      acknowledgeSafetyAlert,
      completeLessonQuiz,
      updateLessonProgress,
      savePrivateReflection,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      moderateCommunityPost,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      submitVoluntarySupportRequest,
      sendTutorMessage,
      resetTutorChat,
      logout,
      signInAsAgeGroup,
      enterLearningPath,
      selectAdultTrack,
      setSelectedTeenRegion,
      registerDemoProfile,
      selectActiveChild,
      addManagedChild,
      setChildLearningPath,
      chooseLegacyChildPath,
      getChildCompletionSummary,
      resetCurrentAgeDemoData,
    }),
    [
      ageGroup,
      adultTrack,
      selectedTeenRegion,
      activeProfile,
      allCommunityPostsForModerator,
      moderatorLogs,
      accessibility,
      locale,
      setLocale,
      parentEducator,
      familyMissions,
      safetyAlerts,
      missedTopicCounts,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      pendingAgeTarget,
      tutorByAge,
      isTutorResponding,
      registeredAccounts,
      managedChildren,
      activeChildId,
      activeChild,
      childProgressById,
      childCandySummary,
      setAgeGroup,
      cancelAgeSwitch,
      confirmAgeSwitchWithPasscode,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      updateAccessibility,
      updateParentEducator,
      updateFamilyProfile,
      recordQuizAttempt,
      toggleMissionComplete,
      acknowledgeSafetyAlert,
      completeLessonQuiz,
      updateLessonProgress,
      savePrivateReflection,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      moderateCommunityPost,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      submitVoluntarySupportRequest,
      sendTutorMessage,
      resetTutorChat,
      logout,
      signInAsAgeGroup,
      enterLearningPath,
      selectAdultTrack,
      setSelectedTeenRegion,
      registerDemoProfile,
      selectActiveChild,
      addManagedChild,
      setChildLearningPath,
      chooseLegacyChildPath,
      getChildCompletionSummary,
      resetCurrentAgeDemoData,
    ]
  );

  const messages = useMemo(() => getMessages(locale), [locale]);

  return (
    <SafeStepsContext.Provider value={value}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="Africa/Addis_Ababa"
        onError={(err) => {
          if (process.env.NODE_ENV === "development") {
            console.warn("[next-intl]", err.message);
          }
        }}
        getMessageFallback={({ namespace, key }) =>
          namespace ? `${namespace}.${key}` : key
        }
      >
        {children}
      </NextIntlClientProvider>
    </SafeStepsContext.Provider>
  );
}

export function useSafeSteps() {
  const ctx = useContext(SafeStepsContext);
  if (!ctx) {
    throw new Error("useSafeSteps must be used inside SafeStepsProvider");
  }
  return ctx;
}
