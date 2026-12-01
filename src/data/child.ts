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
  mascotGreeting: "Hi Maya! Let's read a fun safety story with Lumi today!",
  tutorRoleDescription:
    "Speaks in gentle, simple words with friendly story examples for ages 5–10. Always encourages talking to safe grown-ups.",
  tutorSamplePrompts: [
    "Who are my safe helpers if I feel scared or lost?",
    "What is the difference between a safe surprise and an unsafe secret?",
    "How do I say 'No, stop!' in a strong voice?",
  ],
  lessons: [
    {
      id: "child-1",
      order: 1,
      moduleId: "child-mod-1",
      moduleTitle: "Module 1: Body Rules & Safe Boundaries",
      title: "My Body Belongs to Me",
      shortDescription:
        "An illustrated story about body autonomy, greetings, and asking permission first.",
      moduleTag: "Body Autonomy",
      durationMinutes: 6,
      xpReward: 100,
      status: "completed",
      progressPercent: 100,
      illustrationType: "story",
      offlineReady: true,
      learningObjectives: [
        "Know that you are the boss of your own body.",
        "Choose comfortable greetings like a wave or high-five.",
        "Practice saying 'No!' and telling a safe grown-up.",
      ],
      slides: [
        {
          title: "You are the boss of your body",
          body: "Your body belongs to you! Even when someone is friendly, you get to decide if you want a high-five, a wave, or a hug.",
          simpleBody: "Your body is yours. You can pick a wave or a high-five instead of a hug.",
          keyTakeaway: "It is always okay to say 'No thank you, let's wave instead!'",
        },
        {
          title: "Private parts stay private",
          body: "The parts of your body covered by a swimsuit are private. Nobody should touch them or ask to see them, except a doctor or parent helping keep you healthy—always with a safe parent knowing.",
          simpleBody: "Swimsuit parts are private. Always tell a safe grown-up if anyone breaks this rule.",
          keyTakeaway: "Say 'No!' in a strong voice and tell a safe grown-up right away.",
        },
      ],
      activity: {
        type: "sorting",
        title: "Lumi's Greeting Choice Game",
        prompt: "Your auntie opens her arms for a big hug, but today you feel shy. What can you pick?",
        choices: [
          {
            label: "Smile and offer a friendly wave or fist-bump",
            feedback: "Great choice! Kind grown-ups respect your body boundary.",
          },
          {
            label: "Pretend I have to hug even if I feel uncomfortable",
            feedback: "Remember: you never have to hug if you don't want to. A wave is always okay!",
          },
        ],
      },
      transcript:
        "Lumi says: Hi friend! Your body belongs to you. You can always choose a wave, a high-five, or a hug. And if anyone ever breaks a body rule, say No and tell a safe grown-up right away.",
      quiz: [
        {
          id: "c1-q1",
          question: "What can you say if you do not want a hug right now?",
          options: [
            "Nothing, I have to hug everyone",
            "I can politely say 'No thank you, let's do a high-five!'",
            "I should run away and hide",
          ],
          correctIndex: 1,
          explanation: "You are the boss of your body, and kind people respect your choice!",
        },
      ],
    },
    {
      id: "child-2",
      order: 2,
      moduleId: "child-mod-1",
      moduleTitle: "Module 1: Body Rules & Safe Boundaries",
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
      learningObjectives: [
        "Tell the difference between a happy surprise and an unsafe secret.",
        "Know that safe grown-ups never get mad when you share an unsafe secret.",
      ],
      slides: [
        {
          title: "What is a happy surprise?",
          body: "A happy surprise is something fun that everyone finds out soon—like hiding a birthday drawing for your mom or planning a school celebration!",
          simpleBody: "A happy surprise makes people smile soon, like a birthday card.",
          keyTakeaway: "Happy surprises do not last forever and make people feel joyful.",
        },
        {
          title: "Never keep an unsafe secret",
          body: "If anyone ever tells you 'Don't tell your mom, dad, or teacher,' especially if it makes your tummy feel worried or confused, that is an unsafe secret. Tell a safe grown-up right away!",
          simpleBody: "If someone says 'do not tell your parents' and you feel worried, tell a safe grown-up right away.",
          keyTakeaway: "Safe grown-ups are never mad when you tell them an unsafe secret.",
        },
      ],
      activity: {
        type: "scenario",
        title: "Surprise or Unsafe Secret?",
        prompt: "An older kid says: 'Don't tell your teacher I took your lunchbox, or you'll get in trouble.' What is that?",
        choices: [
          {
            label: "An unsafe secret — tell my teacher or parent right away",
            feedback: "Yes! Anything that uses fear or 'don't tell' is an unsafe secret.",
          },
          {
            label: "A happy surprise",
            feedback: "Not quite—happy surprises don't make us feel scared or threatened.",
          },
        ],
      },
      transcript:
        "Lumi explains: Happy surprises are fun and shared soon! Unsafe secrets make your tummy feel worried. Never keep an unsafe secret—always tell a parent or teacher.",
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
      moduleId: "child-mod-2",
      moduleTitle: "Module 2: Safe Helpers & Kind Play",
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
      learningObjectives: [
        "Name 5 trusted adults in your home, family, or school.",
        "Practice asking for help clearly until someone listens.",
      ],
      slides: [
        {
          title: "Who are safe helpers?",
          body: "Safe helpers are grown-ups who listen, keep you safe, and never ask you to keep scary secrets—like your parents, grandparents, aunties, or school teachers.",
          simpleBody: "Safe helpers are caring grown-ups like parents, grandparents, and teachers.",
          keyTakeaway: "If one helper is busy, keep telling another helper until someone listens!",
        },
      ],
      activity: {
        type: "scenario",
        title: "Practice Asking for Help",
        prompt: "You feel lost near the school gate and your teacher is talking to someone. What should you do?",
        choices: [
          {
            label: "Wait safely by the teacher and say 'Excuse me, I need help!'",
            feedback: "Spot on! Safe helpers want to hear you right away when you need help.",
          },
          {
            label: "Walk off alone without telling anyone",
            feedback: "Always stay near your safe helpers and speak up clearly.",
          },
        ],
      },
      transcript:
        "Lumi says: Count 5 safe helpers on your hand! Parents, grandparents, aunties, teachers. Keep telling until a safe grown-up listens and helps.",
      quiz: [
        {
          id: "c3-q1",
          question:
            "If you tell a grown-up you feel unsafe and they are too busy to listen, what do you do?",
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
      moduleId: "child-mod-2",
      moduleTitle: "Module 2: Safe Helpers & Kind Play",
      title: "Kind Words & Safe Play",
      shortDescription:
        "How to be a caring friend on the playground and speak up when someone says 'stop'.",
      moduleTag: "Kindness & Respect",
      durationMinutes: 7,
      xpReward: 130,
      status: "locked",
      progressPercent: 0,
      illustrationType: "peer",
      offlineReady: true,
      learningObjectives: [
        "Listen right away when a friend says 'stop'.",
        "Use gentle hands and kind words during play.",
      ],
      slides: [
        {
          title: "Hands are for helping, not hurting",
          body: "Good friends use gentle hands and kind words. Pushing, teasing, or grabbing toys hurts feelings and bodies.",
          simpleBody: "Use gentle hands and kind words. Stop playing right away if a friend says 'stop'.",
          keyTakeaway: "Use your words or ask a teacher to help solve playground problems.",
        },
      ],
      activity: {
        type: "sorting",
        title: "Playground Kindness Check",
        prompt: "During tag, your friend says 'Stop, I'm tired!' What should you do?",
        choices: [
          {
            label: "Stop immediately and ask if they want to rest",
            feedback: "Awesome! Listening to 'stop' makes every game safe and fun.",
          },
          {
            label: "Keep chasing them as a joke",
            feedback: "When someone says 'stop', kind friends always stop right away.",
          },
        ],
      },
      transcript:
        "Lumi reminds us: Gentle hands, kind words, and always listening when a friend says stop!",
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
  privateReflections: [],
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
      description: "Read kind stories with your family.",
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
      category: "Personal Safety",
      content:
        "Today I drew my 5-finger Safe Helper hand with my mom and put it on our wall! (Curated demo story)",
      reactions: 19,
      userReacted: true,
      commentCount: 1,
      timestamp: "3h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "cc-1",
          author: "StarOwl9",
          text: "My teacher helped our whole class make a Safe Helper chart too!",
          timestamp: "2h ago",
        },
      ],
    },
    {
      id: "cp-2",
      anonymousAuthor: "HappyBunny3",
      avatarColor: "bg-teal-500",
      category: "Education and Awareness",
      content:
        "Lumi's story taught me it's okay to ask for a wave instead of a hug when I feel shy.",
      reactions: 15,
      userReacted: false,
      commentCount: 0,
      timestamp: "1d ago",
      moderationStatus: "approved",
      comments: [],
    },
  ],
  dailySms: {
    id: "sms-child-1",
    title: "Guardian & Child Story Prompt",
    message:
      "Safe Steps Family Tip: Ask your child today—'Who are 3 safe grown-ups you can talk to if anything ever makes you feel worried?' Praise their answers!",
    language: "English",
    enrolled: true,
    subscriptionStatus: "active",
    deliveryStatus: "Delivered (Simulated)",
    deliveryTime: "05:30 PM",
    deviceLabel: "Guardian Device (Demo)",
    topicTag: "Personal Safety",
    smsQuiz: {
      question: "Quick Family Check: What should a child do if told an unsafe secret?",
      options: [
        "Keep it quiet",
        "Tell a safe grown-up right away",
      ],
      correctIndex: 1,
      explanation: "Unsafe secrets should always be shared with a trusted adult.",
    },
  },
  smsHistory: [
    {
      day: "Yesterday",
      topic: "Body Autonomy",
      excerpt:
        "Remind children they can choose waves, fist-bumps, or hugs with family.",
      status: "Delivered (Simulated)",
    },
  ],
  rightsResources: [
    {
      id: "cr-1",
      title: "Every Child Has the Right to Be Safe",
      legalBasis: "FDRE Constitution (Art. 36) — Child-Friendly Overview",
      articleOrProvision: "Article 36 (Rights of Children)",
      lastReviewedDate: "2026-11-15",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Ethiopian law affirms that children must be protected from physical harm, neglect, and exploitation, and have the right to learn and grow safely.",
      keyProtections: [
        "Right to life, safety, and protection from hurtful punishment.",
        "Right to be heard and cared for by safe adults.",
        "Right to safe schooling and play.",
      ],
      supportPathway: "Talk to your parent, guardian, or school teacher anytime you feel unsafe.",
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
      role: "Prototype Verification Notice",
      description:
        "Demo prototype notice: Verified local child-protection helplines must be configured by program administrators from official government or registered NGO sources before deployment.",
      contactLabel: "[Placeholder: Verify official local helpline before deployment]",
      availability: "Admin verification required",
      isVerificationNotice: true,
    },
  ],
  voluntarySupportRequests: [],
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
