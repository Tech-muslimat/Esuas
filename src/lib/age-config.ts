import { AgeGroup } from "@/types/dashboard";

export interface AgeVisualConfig {
  ageGroup: AgeGroup;
  label: string;
  ageRange: string;
  toneTag: string;
  bannerGradient: string;
  accentRing: string;
  pillClass: string;
  cardRadius: string;
  welcomeSubtext: string;
  pathTitle: string;
  tutorTitle: string;
  communityTitle: string;
  isMatureLayout: boolean;
}

export const AGE_CONFIGS: Record<AgeGroup, AgeVisualConfig> = {
  child: {
    ageGroup: "child",
    label: "Children",
    ageRange: "5–10 yrs",
    toneTag: "Story-led & Safe",
    bannerGradient:
      "from-indigo-600 via-purple-600 to-teal-500 dark:from-indigo-900 dark:via-purple-900 dark:to-teal-800",
    accentRing: "ring-amber-400/50",
    pillClass:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
    cardRadius: "rounded-3xl",
    welcomeSubtext: "Your journey toward knowledge and safety starts here.",
    pathTitle: "My Safety Story Path",
    tutorTitle: "Meet Your Learning Companion",
    communityTitle: "Kid-Safe Kindness Corner",
    isMatureLayout: false,
  },
  teen: {
    ageGroup: "teen",
    label: "Teenagers",
    ageRange: "11–17 yrs",
    toneTag: "Modern & Empowering",
    bannerGradient:
      "from-indigo-700 via-violet-700 to-teal-600 dark:from-indigo-950 dark:via-violet-950 dark:to-teal-900",
    accentRing: "ring-indigo-500/30",
    pillClass:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200 border-indigo-200 dark:border-indigo-500/30",
    cardRadius: "rounded-2xl",
    welcomeSubtext: "Your journey toward knowledge and safety starts here.",
    pathTitle: "Your Learning Path",
    tutorTitle: "Meet Your Learning Companion",
    communityTitle: "Anonymous Teen Peer Space",
    isMatureLayout: false,
  },
  adult: {
    ageGroup: "adult",
    label: "Adults",
    ageRange: "18+ yrs",
    toneTag: "Rights & Community Leadership",
    bannerGradient:
      "from-slate-900 via-indigo-950 to-teal-900 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-900",
    accentRing: "ring-teal-500/30",
    pillClass:
      "bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-200 border-teal-200 dark:border-teal-500/30",
    cardRadius: "rounded-xl",
    welcomeSubtext: "Your journey toward knowledge and safety starts here.",
    pathTitle: "Structured Curriculum",
    tutorTitle: "Meet Your Learning Companion",
    communityTitle: "Moderated Community Forum",
    isMatureLayout: true,
  },
};
