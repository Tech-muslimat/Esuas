import {
  AccessibilitySettings,
  AgeGroup,
  AgeGroupProfile,
  CommunityCategory,
  FamilyMission,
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
  pinConfigured: false,
  childAccessEnabled: true,
  guardianConsentGranted: true,
  consentUpdatedDate: "2026-11-28",
  guardianPasscode: "",
  agePasscodes: {
    child: "",
    teen: "",
    adult: "",
  },
  familyNickname: "Maya",
  childAvatarId: "sun",
  childAgeBand: "5-7",
  familyStreakWeeks: 2,
  allowedModules: {
    bodyAutonomy: true,
    safeSecrets: true,
    trustedHelpers: true,
    kindPlay: true,
  },
  dailyScreenLimitMinutes: 20,
};

export const INITIAL_FAMILY_MISSIONS: FamilyMission[] = [
  {
    id: "mission-1",
    levelNumber: 1,
    lessonId: "child-1",
    title: "Week 1: My Body, My Choice",
    conversationCard:
      "Ask your child: 'When we greet family or friends, would you like a wave, a high-five, or a hug today?'",
    activity:
      "Practice 3 fun greeting options together at dinner so your child sees their 'no' is respected.",
    whatToSay: [
      "You are the boss of your body, and I will always respect your choice.",
      "It is always okay to ask for a wave or fist-bump instead of a hug.",
    ],
    whatToAvoid: [
      "Do not force hugs or kisses with relatives to 'be polite'.",
      "Avoid teasing a child for feeling shy about physical touch.",
    ],
    unlocked: true,
    completed: false,
  },
  {
    id: "mission-2",
    levelNumber: 2,
    lessonId: "child-2",
    title: "Week 2: Surprises vs. Unsafe Secrets",
    conversationCard:
      "Ask together: 'What makes a birthday surprise fun, and why should we never keep a secret that feels scary?'",
    activity:
      "Draw a 5-finger Safe Helper hand together and name 5 trusted adults your child can talk to anytime.",
    whatToSay: [
      "I will never be angry with you for telling me an unsafe secret.",
      "Safe adults never ask children to hide things from their parents.",
    ],
    whatToAvoid: [
      "Avoid scolding or reacting with panic if your child shares a worry.",
      "Never tell a child 'don't tell your mom/dad' even playfully.",
    ],
    unlocked: false,
    completed: false,
  },
  {
    id: "mission-3",
    levelNumber: 3,
    lessonId: "child-3",
    title: "Week 3: Respect & Being a Protector",
    conversationCard:
      "Talk together (especially with boys and fathers): 'How does a strong protector listen when someone says stop?'",
    activity:
      "Play a 2-minute 'Stop & Listen' game: freeze immediately whenever anyone says 'stop', and celebrate good listening.",
    whatToSay: [
      "Real strength means caring for others and respecting everyone's boundaries.",
      "Boys and fathers help build safe homes by listening, showing kindness, and speaking up.",
    ],
    whatToAvoid: [
      "Avoid sayings like 'boys will be boys' when someone ignores boundaries.",
      "Never equate toughness with dominating or ignoring others' feelings.",
    ],
    unlocked: false,
    completed: false,
  },
];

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
