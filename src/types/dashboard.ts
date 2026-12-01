export type AgeGroup = "child" | "teen" | "adult";

export type LessonStatus = "completed" | "current" | "locked";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSlide {
  title: string;
  body: string;
  keyTakeaway: string;
}

export interface LessonItem {
  id: string;
  order: number;
  title: string;
  shortDescription: string;
  moduleTag: string;
  durationMinutes: number;
  xpReward: number;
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
  slides: LessonSlide[];
  quiz: QuizQuestion[];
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

export interface CommunityPost {
  id: string;
  anonymousAuthor: string;
  avatarColor: string;
  category: string;
  content: string;
  reactions: number;
  userReacted?: boolean;
  commentCount: number;
  timestamp: string;
  reported?: boolean;
  comments: {
    id: string;
    author: string;
    text: string;
    timestamp: string;
  }[];
}

export interface DailySmsMessage {
  id: string;
  title: string;
  message: string;
  language: "English" | "Amharic" | "Afaan Oromo" | "Tigrigna";
  enrolled: boolean;
  deliveryTime: string;
  phoneNumberMasked: string;
  topicTag: string;
}

export interface RightsResource {
  id: string;
  title: string;
  legalBasis: string;
  summary: string;
  keyProtections: string[];
  category: "Constitutional" | "Criminal Law" | "Family & Youth" | "Digital Safety";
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

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  read: boolean;
  type: "achievement" | "lesson" | "sms" | "community";
}

export interface TutorMessage {
  id: string;
  sender: "user" | "tutor";
  text: string;
  timestamp: string;
  sourceMode: "Offline RAG Demo" | "Online Demo";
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
  badges: BadgeItem[];
  communityPosts: CommunityPost[];
  dailySms: DailySmsMessage;
  smsHistory: { day: string; topic: string; excerpt: string }[];
  rightsResources: RightsResource[];
  events: EventCampaign[];
  supportResources: SupportResource[];
  notifications: NotificationItem[];
}
