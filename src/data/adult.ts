import { AgeGroupProfile } from "@/types/dashboard";

export const adultProfileData: AgeGroupProfile = {
  ageGroup: "adult",
  ageRangeLabel: "Ages 18+",
  displayName: "Samira H.",
  learnerFirstName: "Samira",
  avatarInitials: "SH",
  level: 6,
  levelTitle: "Community Advocate",
  xpTotal: 1120,
  xpToNextLevel: 1400,
  streakDays: 9,
  dailyGoalMinutes: 20,
  dailyCompletedMinutes: 16,
  mascotName: "Selam",
  mascotGreeting:
    "Explore Ethiopian legal frameworks, prevention strategies, and community leadership tools.",
  tutorRoleDescription:
    "Provides structured, mature guidance on GBV prevention, Ethiopian constitutional & legal frameworks, bystander intervention, and support pathways.",
  tutorSamplePrompts: [
    "Summarize Article 35 of the Ethiopian Constitution regarding women's rights.",
    "How can community leaders recognize and address economic or emotional abuse?",
    "What are survivor-centered principles when someone discloses GBV?",
  ],
  lessons: [
    {
      id: "adult-1",
      order: 1,
      title: "Understanding GBV & Power Dynamics",
      shortDescription:
        "Examine physical, sexual, psychological, and economic forms of gender-based violence and root social norms.",
      moduleTag: "GBV Awareness",
      durationMinutes: 14,
      xpReward: 180,
      status: "completed",
      progressPercent: 100,
      illustrationType: "rights",
      offlineReady: true,
      slides: [
        {
          title: "Beyond physical harm",
          body: "Gender-based violence spans physical assault, sexual coercion, emotional humiliation, and economic control—such as restricting access to earnings, employment, or identity documents.",
          keyTakeaway: "Recognizing non-physical control enables earlier prevention and support.",
        },
        {
          title: "Survivor-centered accountability",
          body: "Effective prevention shifts stigma away from survivors and places accountability squarely on harmful behaviors and unequal power structures.",
          keyTakeaway: "Dignity, confidentiality, and safety guide every intervention.",
        },
      ],
      quiz: [
        {
          id: "a1-q1",
          question:
            "Withholding a partner's wages or preventing them from working is an example of:",
          options: [
            "Normal household budgeting",
            "Economic abuse, a recognized form of gender-based violence",
            "A minor communication misunderstanding",
          ],
          correctIndex: 1,
          explanation:
            "Controlling financial autonomy traps individuals in unsafe situations and is a documented form of GBV.",
        },
      ],
    },
    {
      id: "adult-2",
      order: 2,
      title: "Ethiopian Constitutional & Legal Protections",
      shortDescription:
        "Review Article 35 of the FDRE Constitution, Revised Family Code, and Criminal Code protections.",
      moduleTag: "Ethiopian Laws & Rights",
      durationMinutes: 16,
      xpReward: 220,
      status: "completed",
      progressPercent: 100,
      illustrationType: "rights",
      offlineReady: true,
      slides: [
        {
          title: "Constitutional equality (Article 35)",
          body: "Article 35 of the Constitution of the Federal Democratic Republic of Ethiopia guarantees equal rights for women in marriage, property, employment, and protection from harmful laws and customs.",
          keyTakeaway: "Harmful customs that oppress or injure women are constitutionally prohibited.",
        },
        {
          title: "Criminal Code & Family Code safeguards",
          body: "Ethiopia's 2004 Criminal Code criminalizes domestic violence, rape, abduction, female genital mutilation (FGM), and early marriage, while the Revised Family Code sets 18 as the minimum marriage age.",
          keyTakeaway: "Note: This module provides public legal literacy, not formal legal representation.",
        },
      ],
      quiz: [
        {
          id: "a2-q1",
          question:
            "Under the Revised Family Code of Ethiopia, what is the legal minimum age for marriage?",
          options: ["15 years", "16 years", "18 years"],
          correctIndex: 2,
          explanation:
            "Both spouses must have attained the full age of 18 years under the Revised Family Code.",
        },
      ],
    },
    {
      id: "adult-3",
      order: 3,
      title: "Survivor-Centered Support & Safe Referrals",
      shortDescription:
        "Learn active listening, confidentiality, and trauma-informed referral practices without causing secondary harm.",
      moduleTag: "Support & Referrals",
      durationMinutes: 15,
      xpReward: 240,
      status: "current",
      progressPercent: 45,
      illustrationType: "support",
      offlineReady: true,
      slides: [
        {
          title: "First-line response: LISTEN",
          body: "When someone discloses abuse: listen without interrupting or blaming, believe their account, respect their choices rather than forcing action, and share verified local medical/legal options.",
          keyTakeaway: "Never pressure a survivor or share their story without explicit consent.",
        },
        {
          title: "Safety planning & privacy",
          body: "Discuss safe times and channels to communicate, especially in households where devices are shared.",
          keyTakeaway: "Respecting autonomy keeps the survivor safer.",
        },
      ],
      quiz: [
        {
          id: "a3-q1",
          question:
            "When an adult friend discloses experiencing domestic abuse, what is the most supportive first step?",
          options: [
            "Confront the partner immediately on their behalf",
            "Listen empathetically without blame, protect confidentiality, and offer verified support options",
            "Ask neighbors for their opinion first",
          ],
          correctIndex: 1,
          explanation:
            "Confronting an abuser without the survivor's plan can escalate danger; empathetic listening and confidentiality come first.",
        },
      ],
    },
    {
      id: "adult-4",
      order: 4,
      title: "Healthy Adult Partnerships & Shared Leadership",
      shortDescription:
        "Strengthen mutual decision-making, respectful conflict resolution, and equitable household partnerships.",
      moduleTag: "Healthy Relationships",
      durationMinutes: 12,
      xpReward: 200,
      status: "locked",
      progressPercent: 0,
      illustrationType: "consent",
      offlineReady: true,
      slides: [
        {
          title: "Equity and shared voice",
          body: "Healthy adult relationships practice transparent financial decisions, shared caregiving, and non-violent disagreement.",
          keyTakeaway: "Respectful communication models safety for the entire household.",
        },
      ],
      quiz: [
        {
          id: "a4-q1",
          question: "Which practice strengthens healthy adult partnerships?",
          options: [
            "Transparent shared decision-making and respectful disagreement",
            "Silent treatment during every conflict",
            "Unilateral control over household movement",
          ],
          correctIndex: 0,
          explanation: "Mutual respect and transparent communication sustain safe partnerships.",
        },
      ],
    },
  ],
  badges: [
    {
      id: "ab-1",
      title: "First Lesson",
      description: "Completed your foundational GBV prevention module.",
      earned: true,
      earnedDate: "Nov 20",
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "ab-2",
      title: "Safety Explorer",
      description: "Completed the Ethiopian Constitutional & Legal Protections module.",
      earned: true,
      earnedDate: "Nov 24",
      iconName: "shield",
      xpBonus: 100,
    },
    {
      id: "ab-3",
      title: "Knowledge Builder",
      description: "Demonstrated mastery across rights and awareness quizzes.",
      earned: true,
      earnedDate: "Nov 27",
      iconName: "book",
      xpBonus: 120,
    },
    {
      id: "ab-4",
      title: "Seven-Day Learner",
      description: "Achieved a 7+ day continuous learning streak.",
      earned: true,
      earnedDate: "Nov 29",
      iconName: "flame",
      xpBonus: 150,
    },
    {
      id: "ab-5",
      title: "Community Contributor",
      description: "Contributed constructively to moderated adult discussions.",
      earned: false,
      iconName: "users",
      xpBonus: 150,
    },
  ],
  communityPosts: [
    {
      id: "ap-1",
      anonymousAuthor: "AdvocateBirch24",
      avatarColor: "bg-slate-700",
      category: "Rights Literacy",
      content:
        "Hosting a weekend neighborhood reading circle using the offline PDF summary of Article 35 helped spark thoughtful dialogue among both men and women.",
      reactions: 42,
      userReacted: true,
      commentCount: 2,
      timestamp: "3h ago",
      comments: [
        {
          id: "ac-1",
          author: "CivicOlive12",
          text: "Engaging men and community elders respectfully in prevention discussions makes such a lasting impact.",
          timestamp: "2h ago",
        },
        {
          id: "ac-2",
          author: "BridgeOak09",
          text: "Would love to see the Amharic SMS prompts shared in local iddir meetings too.",
          timestamp: "1h ago",
        },
      ],
    },
    {
      id: "ap-2",
      anonymousAuthor: "HarborStone51",
      avatarColor: "bg-teal-700",
      category: "Healthy Partnerships",
      content:
        "Clear, calm conflict resolution takes practice—especially unlearning the idea that shouting equals authority.",
      reactions: 29,
      userReacted: false,
      commentCount: 0,
      timestamp: "1d ago",
      comments: [],
    },
  ],
  dailySms: {
    id: "sms-adult-1",
    title: "Daily Rights & Prevention Brief",
    message:
      "Safe Steps Brief: Under Ethiopia's Revised Family Code, mutual consent and a minimum age of 18 protect dignity in marriage. Share accurate rights info with your community.",
    language: "Amharic",
    enrolled: true,
    deliveryTime: "07:30 AM",
    phoneNumberMasked: "+251 9** *** *93",
    topicTag: "Legal Literacy",
  },
  smsHistory: [
    {
      day: "Yesterday",
      topic: "Survivor Support",
      excerpt:
        "Believe without judgment, protect confidentiality, and share verified referral pathways.",
    },
    {
      day: "2 days ago",
      topic: "Economic Autonomy",
      excerpt:
        "Equal access to financial resources strengthens family stability and prevents coercion.",
    },
  ],
  rightsResources: [
    {
      id: "ar-1",
      title: "FDRE Constitution — Article 35 (Rights of Women)",
      legalBasis: "Constitution of Ethiopia (1995), Art. 35",
      summary:
        "Establishes full equality in marriage, property acquisition and inheritance, employment, and explicit state duty to eliminate harmful laws and customs.",
      keyProtections: [
        "Equal rights in entering, during, and dissolving marriage.",
        "Protection from laws, customs, and practices that oppress or cause bodily/mental harm.",
        "Equal right to acquire, administer, control, and inherit property.",
      ],
      category: "Constitutional",
    },
    {
      id: "ar-2",
      title: "Criminal Code Protections Against GBV & HTPs",
      legalBasis: "Criminal Code of Ethiopia (Proclamation No. 414/2004)",
      summary:
        "Penalizes domestic violence, sexual assault, abduction for marriage, early marriage, and harmful traditional practices (HTPs) including FGM.",
      keyProtections: [
        "Explicit criminalization of domestic violence between spouses or partners (Art. 564).",
        "Prohibition of FGM and harmful traditional practices.",
        "Criminal penalties for abduction and coercion.",
      ],
      category: "Criminal Law",
    },
    {
      id: "ar-3",
      title: "Revised Family Code Safeguards",
      legalBasis: "Revised Family Code (Proclamation No. 213/2000)",
      summary:
        "Mandates free and full consent of both spouses, minimum marriage age of 18, and joint administration of common marital property.",
      keyProtections: [
        "Minimum legal marriage age of 18 for both men and women.",
        "Prohibition of marriage under coercion or violence.",
        "Equal parental responsibility and protection of children.",
      ],
      category: "Family & Youth",
    },
  ],
  events: [
    {
      id: "ae-1",
      title: "Community Legal Literacy & Bystander Roundtable",
      dateLabel: "Dec 14 • 2:00 PM",
      location: "Hawassa Community Hall & Offline Audio",
      format: "Online & Community",
      description:
        "Practical session with community mediators on Ethiopian family law, survivor-centered referrals, and prevention campaigns.",
      rsvped: true,
    },
    {
      id: "ae-2",
      title: "Safe Workplaces & Digital Respect Forum",
      dateLabel: "Dec 19 • 5:30 PM",
      location: "Addis Ababa Civic Hub",
      format: "In-person",
      description:
        "Developing anti-harassment policies and confidential reporting pathways for local organizations.",
      rsvped: false,
    },
  ],
  supportResources: [
    {
      id: "as-1",
      name: "Official Support & Emergency Verification Notice",
      role: "Important Prototype Disclosure",
      description:
        "Safe Steps does not fabricate helpline numbers or claim unverified organizations are active. Before production deployment, administrators must populate and verify official regional hotlines, One-Stop Centers (hospital-based medical/legal/psychosocial hubs), and registered Ethiopian legal-aid NGOs.",
      contactLabel: "[Placeholder: Populate verified official national & regional numbers]",
      availability: "Verify via official Ministry / hospital directories",
      isVerificationNotice: true,
    },
    {
      id: "as-2",
      name: "Hospital One-Stop Center Pathway (General Guidance)",
      role: "Medical, Legal & Psychosocial Guidance",
      description:
        "In Ethiopia, major public referral hospitals host integrated One-Stop Centers providing confidential medical care, documentation, and social work support. Confirm exact local hospital availability through official health bureaus.",
      contactLabel: "Consult your nearest public referral hospital social work desk",
      availability: "Verify local hours",
    },
  ],
  notifications: [
    {
      id: "an-1",
      title: "9-Day Learning Streak Achieved",
      description: "You have maintained consistent daily engagement in Rights & Prevention.",
      timeAgo: "1h ago",
      read: false,
      type: "achievement",
    },
    {
      id: "an-2",
      title: "Campaign Event Reminder",
      description: "Community Legal Literacy Roundtable is scheduled for Dec 14.",
      timeAgo: "5h ago",
      read: true,
      type: "lesson",
    },
  ],
};
