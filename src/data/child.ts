import { AgeGroupProfile } from "@/types/dashboard";

export const childProfileData: AgeGroupProfile = {
  ageGroup: "child",
  ageRangeLabel: "Ages 5–10",
  displayName: "Maya K.",
  learnerFirstName: "Maya",
  avatarInitials: "MK",
  level: 2,
  levelTitle: "Brave Star",
  xpTotal: 290,
  xpToNextLevel: 400,
  streakDays: 4,
  dailyGoalMinutes: 10,
  dailyCompletedMinutes: 7,
  mascotName: "Lumi",
  mascotGreeting: "Hi Maya! Let's read a fun safety story together today!",
  tutorRoleDescription:
    "Uses gentle, simple words and friendly stories for ages 5–10 about body autonomy, safe helpers, and speaking up.",
  tutorSamplePrompts: [
    "Who are my safe helpers if I feel scared or lost?",
    "What is the difference between a safe surprise and an unsafe secret?",
    "How do I say 'No, stop!' in a strong voice?",
  ],
  lessons: [
    {
      id: "child-1",
      order: 1,
      title: "My Body Belongs to Me",
      shortDescription:
        "An illustrated story about body autonomy, hugs, and asking permission first.",
      moduleTag: "Body Autonomy",
      durationMinutes: 6,
      xpReward: 100,
      status: "completed",
      progressPercent: 100,
      illustrationType: "story",
      offlineReady: true,
      slides: [
        {
          title: "You are the boss of your body",
          body: "Your body belongs to you! Even when someone is friendly, you get to decide if you want a high-five, a wave, or a hug.",
          keyTakeaway: "It is always okay to say 'No thank you, I want a wave instead!'",
        },
        {
          title: "Private parts stay private",
          body: "The parts of your body covered by a swimsuit are private. Nobody should touch them or ask to see them, except a doctor or parent keeping you clean and healthy—and always with a safe parent knowing.",
          keyTakeaway: "Say 'No!' and tell a safe grown-up right away if anyone breaks this rule.",
        },
      ],
      quiz: [
        {
          id: "c1-q1",
          question: "What can you say if you do not want a hug right now?",
          options: [
            "Nothing, I have to hug everyone",
            "I can politely say 'No thank you, let's do a high-five!'",
            "I should run away and hide forever",
          ],
          correctIndex: 1,
          explanation: "You are the boss of your body, and kind people respect your choice!",
        },
      ],
    },
    {
      id: "child-2",
      order: 2,
      title: "Safe Secrets vs. Happy Surprises",
      shortDescription:
        "Learn why happy surprises (like birthday gifts) are fun, while scary secrets should always be told.",
      moduleTag: "Personal Safety",
      durationMinutes: 7,
      xpReward: 110,
      status: "current",
      progressPercent: 50,
      illustrationType: "boundaries",
      offlineReady: true,
      slides: [
        {
          title: "What is a happy surprise?",
          body: "A happy surprise is something fun that everyone finds out soon—like hiding a birthday drawing for your mom or planning a school celebration!",
          keyTakeaway: "Surprises make people smile and don't last forever.",
        },
        {
          title: "Never keep an unsafe secret",
          body: "If anyone ever tells you 'Don't tell your mom, dad, or teacher,' especially if it makes your tummy feel worried or confused, that is an unsafe secret. Tell a safe grown-up right away!",
          keyTakeaway: "Safe grown-ups are never mad when you tell them an unsafe secret.",
        },
      ],
      quiz: [
        {
          id: "c2-q1",
          question:
            "Someone says 'Keep this a secret from your parents or you'll get in trouble.' What should you do?",
          options: [
            "Keep the secret quiet",
            "Tell a safe grown-up like your parent or teacher right away",
            "Wait until next year",
          ],
          correctIndex: 1,
          explanation:
            "Unsafe secrets should never be kept. Telling a trusted adult keeps you safe!",
        },
      ],
    },
    {
      id: "child-3",
      order: 3,
      title: "My Circle of Safe Helpers",
      shortDescription:
        "Build your own 5-finger map of trusted grown-ups at home and school who listen and help.",
      moduleTag: "Trusted Adults",
      durationMinutes: 6,
      xpReward: 120,
      status: "locked",
      progressPercent: 0,
      illustrationType: "support",
      offlineReady: true,
      slides: [
        {
          title: "Who are safe helpers?",
          body: "Safe helpers are grown-ups who listen, keep you safe, and never ask you to keep scary secrets—like your parents, grandparents, aunties, or school teachers.",
          keyTakeaway: "If one helper is busy, keep telling another helper until someone listens!",
        },
      ],
      quiz: [
        {
          id: "c3-q1",
          question: "If you tell a grown-up you feel unsafe and they are too busy to listen, what do you do?",
          options: [
            "Stop trying",
            "Tell another safe grown-up on your helper list until you are heard",
            "Keep it to yourself",
          ],
          correctIndex: 1,
          explanation: "Always keep telling safe helpers until someone helps you!",
        },
      ],
    },
    {
      id: "child-4",
      order: 4,
      title: "Kind Words & Safe Play",
      shortDescription:
        "How to be a caring friend on the playground and speak up when someone is left out.",
      moduleTag: "Kindness & Respect",
      durationMinutes: 7,
      xpReward: 130,
      status: "locked",
      progressPercent: 0,
      illustrationType: "peer",
      offlineReady: true,
      slides: [
        {
          title: "Hands are for helping, not hurting",
          body: "Good friends use gentle hands and kind words. Pushing, teasing, or grabbing toys hurts feelings and bodies.",
          keyTakeaway: "Use your words or ask a teacher to help solve playground problems.",
        },
      ],
      quiz: [
        {
          id: "c4-q1",
          question: "What makes a playground game safe and fun for everyone?",
          options: [
            "Taking turns and listening when someone says 'stop'",
            "Laughing when someone falls",
            "Hiding another child's bag",
          ],
          correctIndex: 0,
          explanation: "Listening when someone says 'stop' makes play safe for all friends.",
        },
      ],
    },
  ],
  badges: [
    {
      id: "cb-1",
      title: "First Lesson",
      description: "Finished your very first safety story!",
      earned: true,
      earnedDate: "Nov 27",
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "cb-2",
      title: "Safety Explorer",
      description: "Learned the Body Autonomy rule.",
      earned: true,
      earnedDate: "Nov 29",
      iconName: "shield",
      xpBonus: 75,
    },
    {
      id: "cb-3",
      title: "Knowledge Builder",
      description: "Finish 2 quizzes with Lumi!",
      earned: false,
      iconName: "book",
      xpBonus: 100,
    },
    {
      id: "cb-4",
      title: "Seven-Day Learner",
      description: "Learn with Safe Steps for 7 days in a row.",
      earned: false,
      iconName: "flame",
      xpBonus: 120,
    },
    {
      id: "cb-5",
      title: "Community Contributor",
      description: "Share a kind star note with your family.",
      earned: false,
      iconName: "users",
      xpBonus: 80,
    },
  ],
  communityPosts: [
    {
      id: "cp-1",
      anonymousAuthor: "SunnyLion5",
      avatarColor: "bg-amber-500",
      category: "Kindness Corner",
      content:
        "Today I drew my 5-finger Safe Helper hand with my mom and put it on our wall!",
      reactions: 19,
      userReacted: true,
      commentCount: 1,
      timestamp: "3h ago",
      comments: [
        {
          id: "cc-1",
          author: "StarOwl9",
          text: "That is awesome! My teacher helped our whole class make one too.",
          timestamp: "2h ago",
        },
      ],
    },
    {
      id: "cp-2",
      anonymousAuthor: "HappyBunny3",
      avatarColor: "bg-teal-500",
      category: "Story Time",
      content:
        "Lumi's story taught me it's okay to ask for a wave instead of a hug when I feel shy.",
      reactions: 15,
      userReacted: false,
      commentCount: 0,
      timestamp: "1d ago",
      comments: [],
    },
  ],
  dailySms: {
    id: "sms-child-1",
    title: "Parent & Child Daily Story Prompt",
    message:
      "Safe Steps Family Tip: Ask your child today—'Who are 3 safe grown-ups you can talk to if anything ever makes you feel worried?' Praise their answers!",
    language: "English",
    enrolled: true,
    deliveryTime: "05:30 PM",
    phoneNumberMasked: "+251 9** *** *12 (Guardian)",
    topicTag: "Family Safety",
  },
  smsHistory: [
    {
      day: "Yesterday",
      topic: "Body Autonomy",
      excerpt:
        "Remind children that they can choose waves, fist-bumps, or hugs with family.",
    },
  ],
  rightsResources: [
    {
      id: "cr-1",
      title: "Every Child Has the Right to Be Safe",
      legalBasis: "Child-Friendly Rights Overview",
      summary:
        "Laws in Ethiopia and around the world say children must be protected from hurting, scaring, or unsafe work—and have the right to learn and play safely.",
      keyProtections: [
        "Right to a safe home and safe school.",
        "Right to be heard by caring grown-ups.",
        "Right to learn and grow healthy.",
      ],
      category: "Family & Youth",
    },
  ],
  events: [
    {
      id: "ce-1",
      title: "Family Safety Story Hour",
      dateLabel: "Dec 14 • 10:00 AM",
      location: "Community Library & Offline Audio Pack",
      format: "In-person",
      description:
        "A joyful read-aloud morning for children ages 5–10 and their parents featuring Lumi's Safety Book.",
      rsvped: true,
    },
  ],
  supportResources: [
    {
      id: "cs-1",
      name: "Ask Your Safe Grown-Up",
      role: "For Children Ages 5–10",
      description:
        "If someone hurts you, scares you, or asks you to keep an unsafe secret, tell your mom, dad, guardian, or teacher right away.",
      contactLabel: "Go to a parent, guardian, or school teacher",
      availability: "Always",
    },
    {
      id: "cs-2",
      name: "Verified Guardian Support Directory",
      role: "Verification Notice",
      description:
        "Demo prototype notice: Verified local child-protection helplines must be configured by program administrators from official government or registered NGO sources before deployment.",
      contactLabel: "[Placeholder: Verify official local helpline before deployment]",
      availability: "Admin configuration required",
      isVerificationNotice: true,
    },
  ],
  notifications: [
    {
      id: "cn-1",
      title: "New Story Unlocked!",
      description: "Lumi has a new story about Safe Secrets vs. Happy Surprises.",
      timeAgo: "30m ago",
      read: false,
      type: "lesson",
    },
  ],
};
