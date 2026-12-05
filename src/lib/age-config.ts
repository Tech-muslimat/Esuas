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
      "from-eswas-plum via-[#8d3b8f] to-eswas-teal dark:from-[#4b1a4e] dark:via-[#5e2461] dark:to-[#0a545b]",
    accentRing: "ring-eswas-coral/50",
    pillClass:
      "bg-eswas-coralTint text-[#9b311b] dark:bg-accent/20 dark:text-[#ffb4a2] border-eswas-coral/30 dark:border-accent/35",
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
      "from-[#5d2061] via-eswas-plum to-eswas-teal dark:from-[#3d1440] dark:via-[#58205b] dark:to-[#094a50]",
    accentRing: "ring-primary/30",
    pillClass:
      "bg-eswas-lavenderTint text-eswas-plum dark:bg-primary/20 dark:text-primary border-border",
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
      "from-eswas-ink via-[#5d2061] to-eswas-teal dark:from-[#1b101d] dark:via-[#3e1641] dark:to-[#083f44]",
    accentRing: "ring-secondary/30",
    pillClass:
      "bg-eswas-tealTint text-eswas-teal dark:bg-secondary/20 dark:text-[#7ee2ec] border-secondary/25 dark:border-secondary/30",
    cardRadius: "rounded-xl",
    welcomeSubtext: "Your journey toward knowledge and safety starts here.",
    pathTitle: "Structured Curriculum",
    tutorTitle: "Meet Your Learning Companion",
    communityTitle: "Moderated Community Forum",
    isMatureLayout: true,
  },
};
