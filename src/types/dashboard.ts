export type AgeGroup = "child" | "teen" | "adult";

export type AdultTrack = "campus-work" | "home-family";

export type ChildLearningPath = "girls" | "boys";

export type LocaleCode = "en" | "am" | "om" | "so";


export type EthiopianRegion =
  | "Addis Ababa"
  | "Amhara"
  | "Oromia"
  | "Afar"
  | "Somali"
  | "Tigray";

export type SupportedLanguage =
  | "English"
  | "Amharic"
  | "Afaan Oromoo"
  | "Somali";

export type LessonStatus = "completed" | "current" | "locked";

export type CommunityCategory =
  | "Personal Safety"
  | "Healthy Relationships"
  | "Digital Safety"
  | "Education and Awareness"
  | "Community Prevention";

export type SafetyTopicFlag =
  | "body_autonomy"
  | "unsafe_secrets"
  | "saying_no"
  | "respect_protector";

export type PictureId =
  | "wave"
  | "hug"
  | "shield"
  | "secret"
  | "adult"
  | "gift"
  | "stop"
  | "help"
  | "respect";

export type ChildAvatarId = "sun" | "lion" | "star" | "tree";
export type ChildAgeBand = "5-7" | "8-10";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  optionPictures?: PictureId[];
  correctIndex: number;
  explanation: string;
  safetyTopic?: SafetyTopicFlag;
}

export interface LessonSlide {
  title: string;
  body: string;
  keyTakeaway: string;
  simpleBody?: string;
}

export interface LessonActivity {
  type: "scenario" | "sorting" | "reflection";
  title: string;
  prompt: string;
  choices?: {
    label: string;
    feedback: string;
  }[];
  reflectionPrompt?: string;
}

export interface LessonItem {
  id: string;
  order: number;
  moduleId: string;
  moduleTitle: string;
  learningPathScope?: "shared" | ChildLearningPath;
  adultTrackScope?: "shared" | AdultTrack;
  settingTag?: string;
  title: string;
  shortDescription: string;
  moduleTag: string;
  durationMinutes: number;
  xpReward: number;
  candyReward?: number;
  rememberTakeaway?: string;
  safeActionSteps?: string[];
  safeActionCard?: {
    title: string;
    steps: string[];
    helpGuidance: string;
  };
  verificationNote?: string;
  regionalAdaptations?: Partial<
    Record<EthiopianRegion, { localNames: string; contextNote: string }>
  >;
  status: LessonStatus;
  progressPercent: number;
  illustrationType:
  | "boundaries"
  | "consent"
  | "cyber"
  | "peer"
  | "rights"
  | "support"
  | "story";
  offlineReady: boolean;
  learningObjectives: string[];
  slides: LessonSlide[];
  activity: LessonActivity;
  transcript: string;
  quiz: QuizQuestion[];
}

export interface PrivateReflection {
  id: string;
  lessonId: string;
  lessonTitle: string;
  text: string;
  savedAt: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
  iconName: "sparkles" | "shield" | "book" | "flame" | "users" | "award";
  xpBonus: number;
}

export type ModerationStatus = "pending" | "approved" | "flagged" | "removed";

export interface CommunityPost {
  id: string;
  anonymousAuthor: string;
  avatarColor: string;
  category: CommunityCategory;
  content: string;
  reactions: number;
  userReacted?: boolean;
  commentCount: number;
  timestamp: string;
  reported?: boolean;
  reportReason?: string;
  moderationStatus: ModerationStatus;
  comments: {
    id: string;
    author: string;
    text: string;
    timestamp: string;
  }[];
}

export interface ModeratorLogEntry {
  id: string;
  action: "Approved" | "Removed" | "Flagged for Review";
  postId: string;
  postExcerpt: string;
  note: string;
  timestamp: string;
}

export interface RightsResource {
  id: string;
  title: string;
  legalBasis: string;
  articleOrProvision: string;
  lastReviewedDate: string;
  verificationStatus: "Verified Educational Summary" | "Draft — Pending Legal Review";
  summary: string;
  keyProtections: string[];
  supportPathway: string;
  category: "Constitutional" | "Criminal Law" | "Family & Youth" | "Support Pathways";
}

export interface EventCampaign {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  format: "In-person" | "Offline Radio / SMS" | "Online & Community";
  description: string;
  rsvped?: boolean;
}

export interface SupportResource {
  id: string;
  name: string;
  role: string;
  description: string;
  contactLabel: string;
  availability: string;
  isVerificationNotice?: boolean;
}

export interface VoluntarySupportRequest {
  id: string;
  topic: string;
  preferredChannel: "Discreet In-App Guide" | "Community Referral Desk (Demo)";
  note: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  read: boolean;
  type: "achievement" | "lesson" | "sms" | "community";
}

export interface RagSourceCitation {
  chunkId: string;
  title: string;
  sourceDoc: string;
  ageScope: AgeGroup | "all";
}

export interface TutorMessage {
  id: string;
  sender: "user" | "tutor";
  text: string;
  timestamp: string;
  sourceMode:
    | "Simulated Offline RAG"
    | "Simulated Online Preview"
    | "Hasab AI Multilingual";
  language?: SupportedLanguage;
  lessonContextTitle?: string;
  sources?: RagSourceCitation[];
  unavailableNotice?: boolean;
  translatedByHasab?: boolean;
}

export interface AccessibilitySettings {
  language: SupportedLanguage;
  fontSize: "normal" | "large" | "xl";
  highContrast: boolean;
  readAloudEnabled: boolean;
  captionsEnabled: boolean;
  simpleLanguageMode: boolean;
}

export interface FamilyMission {
  id: string;
  levelNumber: number;
  lessonId: string;
  title: string;
  conversationCard: string;
  activity: string;
  whatToSay: string[];
  whatToAvoid: string[];
  unlocked: boolean;
  completed: boolean;
}

export interface SafetyCoachingAlert {
  id: string;
  topic: SafetyTopicFlag;
  title: string;
  tip: string;
  createdAt: string;
  acknowledged: boolean;
}

export interface ParentEducatorSettings {
  pinConfigured: boolean;
  childAccessEnabled: boolean;
  guardianConsentGranted: boolean;
  consentUpdatedDate: string;
  guardianPasscode: string;
  agePasscodes: Record<AgeGroup, string>;
  familyNickname: string;
  childAvatarId: ChildAvatarId;
  childAgeBand: ChildAgeBand;
  familyStreakWeeks: number;
  allowedModules: {
    bodyAutonomy: boolean;
    safeSecrets: boolean;
    trustedHelpers: boolean;
    kindPlay: boolean;
  };
  dailyScreenLimitMinutes: number;
}

export interface AgeGroupProfile {
  ageGroup: AgeGroup;
  ageRangeLabel: string;
  displayName: string;
  learnerFirstName: string;
  avatarInitials: string;
  level: number;
  levelTitle: string;
  xpTotal: number;
  xpToNextLevel: number;
  streakDays: number;
  dailyGoalMinutes: number;
  dailyCompletedMinutes: number;
  mascotName: string;
  mascotGreeting: string;
  tutorRoleDescription: string;
  tutorSamplePrompts: string[];
  lessons: LessonItem[];
  privateReflections: PrivateReflection[];
  badges: BadgeItem[];
  communityPosts: CommunityPost[];
  rightsResources: RightsResource[];
  events: EventCampaign[];
  supportResources: SupportResource[];
  voluntarySupportRequests: VoluntarySupportRequest[];
  notifications: NotificationItem[];
}

export type GuardianConsentStatus =
  | "consent_recorded"
  | "pending_guardian_contact"
  | "discreet_counselor_support";

export interface ManagedChildProfile {
  id: string;
  nickname: string;
  age: number;
  ageBand: ChildAgeBand;
  learningPath?: ChildLearningPath;
  gender?: "prefer_not_to_say" | "girl" | "boy";
  avatarId: ChildAvatarId;
  createdAt: string;
}

export interface ChildProgressRecord {
  lessonStatusById: Record<string, LessonStatus>;
  lessonPercentById: Record<string, number>;
  xpTotal: number;
  earnedBadgeIds: string[];
  candiesTotal?: number;
  awardedCandyLessonIds?: string[];
}

export interface RegisteredDemoAccount {
  id: string;
  ageGroup: AgeGroup;
  adultTrack?: AdultTrack;
  displayName: string;
  ageLabel: string;
  guardianName?: string;
  guardianConsentStatus?: GuardianConsentStatus;
  familySpaceName?: string;
  childNicknames?: string[];
  createdAt: string;
}

export interface DemoRegistrationInput {
  ageGroup: AgeGroup;
  adultTrack?: AdultTrack;
  displayName: string;
  ageLabel: string;
  guardianName?: string;
  guardianConsentStatus?: GuardianConsentStatus;
  familySpaceName?: string;
  parentPin?: string;
  children?: {
    nickname: string;
    age: number;
    learningPath: ChildLearningPath;
    gender?: "prefer_not_to_say" | "girl" | "boy";
    avatarId: ChildAvatarId;
  }[];
}
