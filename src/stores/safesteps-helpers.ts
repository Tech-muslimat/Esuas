import {
  AccessibilitySettings,
  AgeGroup,
  AgeGroupProfile,
  CommunityCategory,
  ModeratorLogEntry,
  ParentEducatorSettings,
  TutorMessage,
} from "@/types/dashboard";

export const STANDARD_COMMUNITY_CATEGORIES: CommunityCategory[] = [
  "Personal Safety",
  "Healthy Relationships",
  "Digital Safety",
  "Education and Awareness",
  "Community Prevention",
];

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  language: "English",
  fontSize: "normal",
  highContrast: false,
  readAloudEnabled: true,
  captionsEnabled: true,
  simpleLanguageMode: false,
};

export const DEFAULT_PARENT_EDUCATOR: ParentEducatorSettings = {
  childAccessEnabled: true,
  guardianConsentGranted: true,
  consentUpdatedDate: "2026-11-28",
  guardianPasscode: "1234",
  agePasscodes: {
    child: "1234",
    teen: "1234",
    adult: "1234",
  },
  allowedModules: {
    bodyAutonomy: true,
    safeSecrets: true,
    trustedHelpers: true,
    kindPlay: true,
  },
  dailyScreenLimitMinutes: 20,
};

export const INITIAL_MODERATOR_LOGS: ModeratorLogEntry[] = [
  {
    id: "mod-log-1",
    action: "Approved",
    postId: "tp-1",
    postExcerpt: "Turning off read receipts and keeping my account private...",
    note: "Verified no personal identifiers; constructive digital boundary tip.",
    timestamp: "2h ago",
  },
  {
    id: "mod-log-2",
    action: "Approved",
    postId: "ap-1",
    postExcerpt: "Hosting a weekend neighborhood reading circle using the offline PDF...",
    note: "Safe community prevention reflection.",
    timestamp: "3h ago",
  },
];

/**
 * Checks whether user-submitted community text appears to contain
 * identifying survivor or personal contact information (phone, email, full-name patterns).
 */
export function containsPotentialIdentifyingInfo(text: string): string | null {
  if (/(\+?\d[\d\s-]{6,}\d)/.test(text)) {
    return "Please remove phone numbers or numeric contact details before submitting.";
  }
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)) {
    return "Please remove email addresses to protect privacy.";
  }
  if (/@[a-zA-Z0-9_]{3,}/.test(text)) {
    return "Please avoid social media handles (@username) so everyone stays protected.";
  }
  return null;
}

export function buildInitialTutorGreeting(
  profile: AgeGroupProfile,
  isOnline: boolean
): TutorMessage {
  const mode: TutorMessage["sourceMode"] = isOnline
    ? "Simulated Online Preview"
    : "Simulated Offline RAG";

  if (profile.ageGroup === "child") {
    return {
      id: "tutor-welcome-child",
      sender: "tutor",
      text: `Hi ${profile.learnerFirstName}! I'm ${profile.mascotName}, your friendly story helper. Ask me about safe helpers, body rules, or happy surprises vs. unsafe secrets! (Simulated demo — I am a learning helper, not a grown-up helper or emergency service.)`,
      timestamp: "Just now",
      sourceMode: mode,
      language: "English",
    };
  }
  if (profile.ageGroup === "adult") {
    return {
      id: "tutor-welcome-adult",
      sender: "tutor",
      text: `Hello ${profile.learnerFirstName}. I'm ${profile.mascotName}, your Safe Steps learning companion. Ask about Ethiopian constitutional protections, prevention strategies, or survivor-centered referrals. (Simulated local demo — not legal advice or clinical counseling.)`,
      timestamp: "Just now",
      sourceMode: mode,
      language: "English",
    };
  }
  return {
    id: "tutor-welcome-teen",
    sender: "tutor",
    text: `Hey ${profile.learnerFirstName}! I'm ${profile.mascotName}, your Safe Steps companion. Ask about consent, cyber safety, peer pressure, or supporting a friend. Conversations stay private on this profile. (Simulated local demo — not a therapist or emergency service.)`,
    timestamp: "Just now",
    sourceMode: mode,
    language: "English",
  };
}

export function getAnonymousHandle(ageGroup: AgeGroup, role: "post" | "comment"): string {
  const suffix = Math.floor(10 + Math.random() * 89);
  if (role === "comment") {
    return ageGroup === "adult" ? `CommunityPeer${suffix}` : `KindRiver${suffix}`;
  }
  if (ageGroup === "child") return `KindStar${suffix}`;
  if (ageGroup === "adult") return `CivicVoice${suffix}`;
  return `BrightLeaf${suffix}`;
}
