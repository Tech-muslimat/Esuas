import { AgeGroupProfile } from "@/types/dashboard";

export const teenProfileData: AgeGroupProfile = {
  ageGroup: "teen",
  ageRangeLabel: "Ages 11–17",
  displayName: "Alex T.",
  learnerFirstName: "Alex",
  avatarInitials: "AT",
  level: 4,
  levelTitle: "Boundary Builder",
  xpTotal: 640,
  xpToNextLevel: 800,
  streakDays: 6,
  dailyGoalMinutes: 15,
  dailyCompletedMinutes: 10,
  mascotName: "Kora",
  mascotGreeting: "Ready to level up your digital and personal safety skills?",
  tutorRoleDescription:
    "Adapts explanations for ages 11–17 on consent, digital privacy, controlling behavior, and supporting peers—without pressuring personal disclosure.",
  tutorSamplePrompts: [
    "How do I set a digital boundary when a friend pressures me for passwords?",
    "What does enthusiastic consent mean in everyday friendships?",
    "How can I safely support a classmate experiencing online harassment?",
  ],
  lessons: [
    {
      id: "teen-1",
      order: 1,
      moduleId: "teen-mod-1",
      moduleTitle: "Module 1: Healthy Friendships & Consent",
      title: "Respectful Friendships & Green Flags",
      shortDescription:
        "Identify healthy communication, mutual respect, and early signs of controlling behavior.",
      moduleTag: "Healthy Relationships",
      durationMinutes: 8,
      xpReward: 120,
      status: "completed",
      progressPercent: 100,
      illustrationType: "peer",
      offlineReady: true,
      learningObjectives: [
        "Distinguish healthy support from controlling or isolating behavior.",
        "Recognize emotional manipulation tactics like guilt-tripping.",
      ],
      slides: [
        {
          title: "What makes a friendship feel safe?",
          body: "Healthy friendships rely on trust, honesty, and respecting each other's space. Neither person should feel pressured, mocked, or isolated from family and other friends.",
          simpleBody: "Good friends listen, respect your 'no', and never isolate you from others.",
          keyTakeaway: "Green flags include listening without judgment and respecting 'no'.",
        },
        {
          title: "Recognizing controlling behavior early",
          body: "Control disguised as care—such as demanding constant check-ins, checking your phone without permission, or guilt-tripping—is an early warning sign.",
          simpleBody: "Checking your phone or making you feel guilty for saying no are warning signs.",
          keyTakeaway: "Care never requires giving up your privacy or autonomy.",
        },
      ],
      activity: {
        type: "scenario",
        title: "Fictional Scenario: Group Chat Check-Ins",
        prompt: "Fictional story: Abel gets upset whenever his friend doesn't reply within 2 minutes and says 'If you cared, you'd share your location.' What is happening?",
        choices: [
          {
            label: "Controlling behavior disguised as caring",
            feedback: "Correct. Respectful friends allow space and don't demand constant tracking.",
          },
          {
            label: "Normal proof of loyalty",
            feedback: "Healthy trust never demands surveillance or instant replies.",
          },
        ],
      },
      transcript:
        "Kora: Healthy friendships give you breathing room. Control disguised as care—like demanding passwords or guilt-tripping—is a red flag.",
      quiz: [
        {
          id: "t1-q1",
          question: "Which action is a clear 'green flag' in a close friendship?",
          options: [
            "Checking your messages when you leave the room",
            "Accepting when you say you need quiet time without getting angry",
            "Asking you to stop talking to your other friends",
          ],
          correctIndex: 1,
          explanation:
            "Respecting personal time and boundaries builds trust and emotional safety.",
        },
        {
          id: "t1-q2",
          question:
            "If someone makes you feel guilty every time you disagree, what should you recognize?",
          options: [
            "It is a sign of unhealthy emotional pressure",
            "It proves they care deeply about you",
            "You should always agree to keep the peace",
          ],
          correctIndex: 0,
          explanation:
            "Guilt-tripping to override your choices is emotional manipulation, not healthy care.",
        },
      ],
    },
    {
      id: "teen-2",
      order: 2,
      moduleId: "teen-mod-1",
      moduleTitle: "Module 1: Healthy Friendships & Consent",
      title: "Consent & Personal Boundaries",
      shortDescription:
        "Learn how clear, ongoing consent works in conversations, shared photos, and personal space.",
      moduleTag: "Consent & Boundaries",
      durationMinutes: 10,
      xpReward: 150,
      status: "completed",
      progressPercent: 100,
      illustrationType: "consent",
      offlineReady: true,
      learningObjectives: [
        "Define enthusiastic, reversible consent.",
        "Apply consent principles to photos, voice notes, and personal space.",
      ],
      slides: [
        {
          title: "Consent is clear and ongoing",
          body: "Consent means freely saying 'yes' without pressure, tricks, or fear. Anyone can change their mind at any time—even if they agreed earlier.",
          simpleBody: "Consent is a free 'yes' with zero pressure. Anyone can change their mind anytime.",
          keyTakeaway: "Silence or hesitation is not consent.",
        },
        {
          title: "Boundaries apply offline and online",
          body: "Sharing someone's photo, voice note, or private story without permission crosses a boundary. Always ask before posting or forwarding.",
          simpleBody: "Always ask permission before posting or forwarding someone's photo or message.",
          keyTakeaway: "Respecting boundaries protects dignity everywhere.",
        },
      ],
      activity: {
        type: "reflection",
        title: "Private Learning Reflection",
        prompt: "Write a calm boundary phrase you feel comfortable using if someone asks to repost a photo you'd rather keep private.",
        reflectionPrompt: "Example: 'Please don't post that one—I want to keep it private.' (Saved privately on your profile only.)",
      },
      transcript:
        "Kora: Consent means a pressure-free yes, and changing your mind is always valid. Ask before sharing anyone's photo or story.",
      quiz: [
        {
          id: "t2-q1",
          question: "When is consent valid?",
          options: [
            "When someone stays silent to avoid awkwardness",
            "When it is freely given, informed, and can be withdrawn anytime",
            "Once someone agrees one time, it lasts forever",
          ],
          correctIndex: 1,
          explanation:
            "Consent must be voluntary, clear, and reversible at any point.",
        },
      ],
    },
    {
      id: "teen-3",
      order: 3,
      moduleId: "teen-mod-2",
      moduleTitle: "Module 2: Digital Privacy & Peer Action",
      title: "Cyber Safety & Digital Privacy",
      shortDescription:
        "Protect your accounts, spot online coercion, and handle image-based pressure safely.",
      moduleTag: "Cyber Safety",
      durationMinutes: 12,
      xpReward: 160,
      status: "current",
      progressPercent: 60,
      illustrationType: "cyber",
      offlineReady: true,
      learningObjectives: [
        "Protect personal passwords, location settings, and private media.",
        "Follow safe steps if someone tries online coercion or secrecy pressure.",
      ],
      slides: [
        {
          title: "Guard your digital footprint",
          body: "Keep private photos, location tags, and passwords off shared spaces. Strong privacy settings and two-factor authentication keep strangers and manipulative peers out.",
          simpleBody: "Keep passwords, location tags, and private photos private. Use strong privacy settings.",
          keyTakeaway: "You never owe anyone your password or private images.",
        },
        {
          title: "Responding to online pressure or threats",
          body: "If someone threatens to share private information or pressures you online, pause, do not send money or more images, save evidence safely if possible, block the account, and tell a trusted adult or school counselor.",
          simpleBody: "If threatened online: stop replying, do not send more images, block them, and tell a trusted adult.",
          keyTakeaway: "Block, document safely, and seek trusted help early.",
        },
      ],
      activity: {
        type: "scenario",
        title: "Fictional Scenario: Password Pressure",
        prompt: "Fictional situation: A new online friend asks for your account password 'just to help you unlock game coins' and says 'don't tell your parents.' What's the safest move?",
        choices: [
          {
            label: "Refuse, block the contact, and let a trusted adult know about the secrecy pressure",
            feedback: "Smart! Requests for passwords + secrecy are classic manipulation tactics.",
          },
          {
            label: "Give them a temporary password first",
            feedback: "Even temporary password access can expose private chats and contacts.",
          },
        ],
      },
      transcript:
        "Kora: Your passwords and privacy belong to you. If an online contact demands secrecy or pressures you, stop replying, block, and talk to a trusted adult.",
      quiz: [
        {
          id: "t3-q1",
          question:
            "A friend asks for your social media password 'to prove you trust them.' What is the safest response?",
          options: [
            "Share it so they don't get upset",
            "Politely refuse—passwords are private even in close friendships",
            "Create a second secret account",
          ],
          correctIndex: 1,
          explanation:
            "Healthy trust does not demand access to private accounts or passwords.",
        },
        {
          id: "t3-q2",
          question:
            "What is the best first step if an online contact pressures you to keep chats secret from parents or teachers?",
          options: [
            "Keep the secret to appear mature",
            "Stop engaging, save evidence if safe, block, and talk to a trusted adult",
            "Delete your whole device immediately without telling anyone",
          ],
          correctIndex: 1,
          explanation:
            "Secrecy pressure is a classic manipulation tactic. Saving evidence if safe and informing a trusted adult helps protect you.",
        },
      ],
    },
    {
      id: "teen-4",
      order: 4,
      moduleId: "teen-mod-2",
      moduleTitle: "Module 2: Digital Privacy & Peer Action",
      title: "Navigating Peer Pressure & Bystander Action",
      shortDescription:
        "Practice confident refusal phrases and safe ways to support friends facing harassment.",
      moduleTag: "Peer Pressure",
      durationMinutes: 11,
      xpReward: 180,
      status: "locked",
      progressPercent: 0,
      illustrationType: "boundaries",
      offlineReady: true,
      learningObjectives: [
        "Use calm, confident refusal strategies against peer pressure.",
        "Apply safe bystander options (Distract, Delegate, Check In).",
      ],
      slides: [
        {
          title: "Standing firm without escalating",
          body: "You can refuse peer pressure calmly with direct lines like 'I'm not comfortable with that' or changing the subject and walking toward a safe group.",
          simpleBody: "Say 'I am not comfortable with that' calmly and walk toward a safe group.",
          keyTakeaway: "Confident boundaries protect both you and your friends.",
        },
        {
          title: "Safe bystander support (The 3 Ds)",
          body: "When witnessing harassment, choose a safe option: Distract the situation, Delegate by alerting a teacher/adult, or check in directly with the person afterward.",
          simpleBody: "Be a safe helper: distract calmly, get a teacher, or check on the person afterward.",
          keyTakeaway: "Never put yourself in physical danger—safety comes first.",
        },
      ],
      activity: {
        type: "reflection",
        title: "Private Bystander Reflection",
        prompt: "What is one calm thing you could say privately to support a classmate who was teased in a group chat?",
        reflectionPrompt: "Example: 'Hey, that chat wasn't fair to you. Are you doing okay?' (Private to your profile.)",
      },
      transcript:
        "Kora: When someone is targeted, you don't need to fight—distract, delegate to an adult, or check in privately afterward.",
      quiz: [
        {
          id: "t4-q1",
          question:
            "You see a classmate being cornered and mocked in a hallway. Which bystander action is safest?",
          options: [
            "Film it and post it online",
            "Create a calm distraction or quickly get a trusted teacher",
            "Join in so you aren't targeted",
          ],
          correctIndex: 1,
          explanation:
            "Distracting or involving a trusted adult interrupts harm safely without escalating violence.",
        },
      ],
    },
    {
      id: "teen-5",
      order: 5,
      moduleId: "teen-mod-3",
      moduleTitle: "Module 3: Recognizing Harm & Support",
      title: "Recognizing Harmful Behavior & Seeking Help",
      shortDescription:
        "Understand emotional, physical, and digital harm—and how to connect with trusted support.",
      moduleTag: "Awareness & Support",
      durationMinutes: 12,
      xpReward: 200,
      status: "locked",
      progressPercent: 0,
      illustrationType: "support",
      offlineReady: true,
      learningObjectives: [
        "Recognize that responsibility for harm always lies with the person causing it.",
        "Know how to reach trusted adults and verified support channels.",
      ],
      slides: [
        {
          title: "Harm is never the survivor's fault",
          body: "Gender-based violence includes verbal intimidation, unwanted touching, coercion, and digital harassment. Responsibility always rests with the person causing harm.",
          simpleBody: "If someone crosses a boundary or hurts another person, it is never the target's fault.",
          keyTakeaway: "Speaking up to a trusted adult is a sign of strength.",
        },
      ],
      activity: {
        type: "scenario",
        title: "Supporting a Friend Safely",
        prompt: "A close friend tells you someone has been threatening them after school and asks what to do. How can you help?",
        choices: [
          {
            label: "Listen without blaming them and offer to walk with them to a school counselor or trusted adult",
            feedback: "Yes! Calm, non-judgmental support and connecting with a trusted adult is safest.",
          },
          {
            label: "Tell them to ignore it and never mention it",
            feedback: "Silence helps threats continue; supportive listening and trusted adults make things safer.",
          },
        ],
      },
      transcript:
        "Kora: Harm is never the survivor's fault. Supporting a friend means listening without blame and helping them reach a trusted adult.",
      quiz: [
        {
          id: "t5-q1",
          question: "Who is responsible when someone violates another person's boundaries?",
          options: [
            "The person who crossed the boundary",
            "The person who was wearing certain clothes",
            "Everyone in the friend group equally",
          ],
          correctIndex: 0,
          explanation:
            "Only the person who chooses to cross a boundary or cause harm is responsible.",
        },
      ],
    },
  ],
  privateReflections: [
    {
      id: "ref-teen-1",
      lessonId: "teen-1",
      lessonTitle: "Respectful Friendships & Green Flags",
      text: "Real friends respect when I say I need to log off and finish homework.",
      savedAt: "Nov 28",
    },
  ],
  badges: [
    {
      id: "tb-1",
      title: "First Lesson",
      description: "Completed your first Safe Steps awareness lesson.",
      earned: true,
      earnedDate: "Nov 25",
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "tb-2",
      title: "Safety Explorer",
      description: "Explored consent and healthy friendship modules.",
      earned: true,
      earnedDate: "Nov 28",
      iconName: "shield",
      xpBonus: 75,
    },
    {
      id: "tb-3",
      title: "Knowledge Builder",
      description: "Completed two consecutive assessments.",
      earned: true,
      earnedDate: "Nov 30",
      iconName: "book",
      xpBonus: 100,
    },
    {
      id: "tb-4",
      title: "Seven-Day Learner",
      description: "Maintain a 7-day learning streak (1 day to go!).",
      earned: false,
      iconName: "flame",
      xpBonus: 150,
    },
    {
      id: "tb-5",
      title: "Community Contributor",
      description: "Submit a supportive reflection to the peer space.",
      earned: false,
      iconName: "users",
      xpBonus: 100,
    },
  ],
  communityPosts: [
    {
      id: "tp-1",
      anonymousAuthor: "QuietCedar42",
      avatarColor: "bg-indigo-500",
      category: "Digital Safety",
      content:
        "Turning off read receipts and keeping my account private helped me stop stressing when classmates expect instant replies late at night.",
      reactions: 24,
      userReacted: false,
      commentCount: 2,
      timestamp: "2h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "tc-1",
          author: "TealRiver19",
          text: "I did the same thing last month! Protecting your sleep and peace is huge.",
          timestamp: "1h ago",
        },
        {
          id: "tc-2",
          author: "AmberSky08",
          text: "Thanks for sharing this tip—going to update my privacy settings too.",
          timestamp: "40m ago",
        },
      ],
    },
    {
      id: "tp-2",
      anonymousAuthor: "BrightAcacia11",
      avatarColor: "bg-teal-600",
      category: "Healthy Relationships",
      content:
        "How do you handle a group chat where people start making mean jokes about someone who isn't in the chat? I don't want to stay silent.",
      reactions: 31,
      userReacted: true,
      commentCount: 1,
      timestamp: "5h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "tc-3",
          author: "CalmHorizon7",
          text: "Even saying 'Not cool, let's drop this' or privately checking on the person makes a real difference.",
          timestamp: "4h ago",
        },
      ],
    },
    {
      id: "tp-3",
      anonymousAuthor: "SilverReed88",
      avatarColor: "bg-violet-600",
      category: "Personal Safety",
      content:
        "The consent lesson reminded me that changing your mind halfway through a plan is totally okay. Real friends respect that.",
      reactions: 18,
      userReacted: false,
      commentCount: 0,
      timestamp: "1d ago",
      moderationStatus: "pending",
      comments: [],
    },
  ],
  dailySms: {
    id: "sms-teen-1",
    title: "Today's Digital Boundary Tip",
    message:
      "Safe Steps Tip: Real trust never asks for your passwords or private photos. If someone pressures you online, pause, block, and talk to a trusted adult.",
    language: "English",
    enrolled: true,
    subscriptionStatus: "active",
    deliveryStatus: "Delivered (Simulated)",
    deliveryTime: "08:00 AM",
    deviceLabel: "Enrolled Demo Device",
    topicTag: "Digital Safety",
    smsQuiz: {
      question: "SMS Mini-Check: Does healthy friendship ever require sharing account passwords?",
      options: [
        "No — digital privacy applies to every friendship",
        "Yes — to prove loyalty",
      ],
      correctIndex: 0,
      explanation: "Keeping passwords private protects both you and your contacts.",
    },
  },
  smsHistory: [
    {
      day: "Yesterday",
      topic: "Consent",
      excerpt:
        "Consent is an enthusiastic 'yes' without pressure—and you can always change your mind.",
      status: "Delivered (Simulated)",
    },
    {
      day: "2 days ago",
      topic: "Bystander Action",
      excerpt:
        "Notice someone being excluded or teased? Checking in privately afterward shows powerful care.",
      status: "Delivered (Simulated)",
    },
  ],
  rightsResources: [
    {
      id: "tr-1",
      title: "Protection of Children & Youth from Harm",
      legalBasis: "Constitution of the Federal Democratic Republic of Ethiopia",
      articleOrProvision: "Article 36 (Rights of Children)",
      lastReviewedDate: "2026-11-20",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Every child and adolescent under 18 has the constitutional right to protection from exploitative practices, neglect, and abuse at school, home, or online.",
      keyProtections: [
        "Right to life, safety, and protection from corporal or degrading harm.",
        "Right to express views freely in matters affecting your wellbeing.",
        "Access to safe education free from harassment.",
      ],
      supportPathway: "Speak with a parent, school counselor, or trusted teacher.",
      category: "Constitutional",
    },
    {
      id: "tr-2",
      title: "Minimum Marriage Age & Voluntary Consent",
      legalBasis: "Revised Family Code of Ethiopia (Proclamation No. 213/2000)",
      articleOrProvision: "Article 7 (Minimum Age — 18 Years)",
      lastReviewedDate: "2026-11-20",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Ethiopian family law sets 18 as the legal minimum age for marriage and prohibits coercion or forced marriage.",
      keyProtections: [
        "No one may force a minor into early marriage.",
        "Marriage requires free and full consent of both adults.",
      ],
      supportPathway: "Contact a trusted school administrator or local women & youth affairs bureau.",
      category: "Family & Youth",
    },
    {
      id: "tr-3",
      title: "Digital Harassment & Non-Consensual Image Sharing",
      legalBasis: "Youth Digital Safety & Legal Literacy Draft",
      articleOrProvision: "Draft Summary — Pending Specific Statute Citation",
      lastReviewedDate: "2026-11-25",
      verificationStatus: "Draft — Pending Legal Review",
      summary:
        "Draft educational note: Non-consensual sharing of private photos, threats, and online coercion are harmful acts under review for exact Ethiopian statutory cross-references.",
      keyProtections: [
        "Save evidence safely without forwarding harmful material.",
        "Block offending accounts and inform a trusted adult.",
      ],
      supportPathway: "Seek school counselor guidance and verified local legal-aid support.",
      category: "Criminal Law",
    },
  ],
  events: [
    {
      id: "te-1",
      title: "Youth Digital Safety & Respect Workshop",
      dateLabel: "Dec 12 • 4:00 PM",
      location: "Addis Ababa Youth Center & Offline Packet",
      format: "In-person",
      description:
        "Interactive peer workshop on spotting online manipulation, protecting social accounts, and supporting classmates.",
      rsvped: false,
    },
    {
      id: "te-2",
      title: "16 Days of Activism: Teen Voices Campaign",
      dateLabel: "Dec 15 • All Day",
      location: "SMS Broadcast & School Clubs",
      format: "Offline Radio / SMS",
      description:
        "Join teens sharing pledges for respectful, violence-free schools via daily SMS prompts.",
      rsvped: true,
    },
  ],
  supportResources: [
    {
      id: "ts-1",
      name: "Trusted Adult & School Counselor Check-In",
      role: "Learner-Controlled First Step",
      description:
        "If you feel unsafe, threatened, or pressured online or offline, reach out to a parent, guardian, school counselor, or trusted teacher whenever you choose.",
      contactLabel: "Speak with a trusted adult in your school or home",
      availability: "In-person / Anytime",
    },
    {
      id: "ts-2",
      name: "Official Local Emergency & Helpline Directory",
      role: "Verification Required Before Live Deployment",
      description:
        "Demo prototype notice: Safe Steps does not display unverified or fictional hotline numbers. In production, this directory displays officially verified national emergency numbers and registered Ethiopian support organizations.",
      contactLabel: "[Placeholder: Verify official local helpline before deployment]",
      availability: "Verify with official regional directory",
      isVerificationNotice: true,
    },
  ],
  voluntarySupportRequests: [],
  notifications: [
    {
      id: "tn-1",
      title: "6-Day Streak Going Strong!",
      description: "Complete today's Cyber Safety lesson to earn your Seven-Day Learner badge.",
      timeAgo: "15m ago",
      read: false,
      type: "achievement",
    },
    {
      id: "tn-2",
      title: "Daily SMS Preview Ready",
      description: "New micro-lesson available in Daily SMS Learning.",
      timeAgo: "2h ago",
      read: false,
      type: "sms",
    },
    {
      id: "tn-3",
      title: "New Reply in Peer Space",
      description: "TealRiver19 replied to a discussion on digital safety.",
      timeAgo: "4h ago",
      read: true,
      type: "community",
    },
  ],
};
