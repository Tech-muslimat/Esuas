import { AgeGroupProfile } from "@/types/dashboard";

export const childProfileData: AgeGroupProfile = {
  ageGroup: "child",
  ageRangeLabel: "Ages 5–10",
  displayName: "Maya",
  learnerFirstName: "Maya",
  avatarInitials: "MY",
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
      moduleTitle: "Family Club Levels 1–3",
      title: "Level 1: My Body Belongs to Me",
      shortDescription:
        "Illustrated story on body autonomy, safe greetings, and personal boundaries.",
      moduleTag: "Body Autonomy",
      durationMinutes: 6,
      xpReward: 100,
      status: "completed",
      progressPercent: 100,
      illustrationType: "story",
      offlineReady: true,
      learningObjectives: [
        "Know that your body belongs to you.",
        "Choose comfortable greetings like a wave or high-five.",
        "Say 'No!' and tell a safe grown-up if a rule is broken.",
      ],
      slides: [
        {
          title: "1. You are the boss of your body",
          body: "Your body belongs to you! Even when someone is friendly, you get to pick a wave, a high-five, or a hug.",
          simpleBody: "Your body is yours. Pick a wave or high-five anytime.",
          keyTakeaway: "It is always okay to say 'No thank you, let's wave instead!'",
        },
        {
          title: "2. Private parts stay private",
          body: "The parts covered by a swimsuit are private. Nobody should touch them or ask to see them, except a doctor or parent keeping you healthy—always with a safe parent knowing.",
          simpleBody: "Swimsuit parts are private. Tell a safe adult if anyone breaks this rule.",
          keyTakeaway: "Private body rules protect every child.",
        },
        {
          title: "3. Ask a safe grown-up",
          body: "If anyone ever makes you feel worried or breaks a body rule, say 'No!' in a strong voice and tell a parent or teacher right away.",
          simpleBody: "Say No and tell your parent or teacher right away.",
          keyTakeaway: "Safe grown-ups are always ready to listen and help.",
        },
      ],
      activity: {
        type: "sorting",
        title: "Greeting Choice Game",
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
        "Lumi says: Your body belongs to you. You can always choose a wave, a high-five, or a hug. And if anyone ever breaks a body rule, say No and tell a safe grown-up.",
      quiz: [
        {
          id: "c1-q1",
          safetyTopic: "body_autonomy",
          question: "What can you choose if you do not want a hug right now?",
          options: [
            "Offer a friendly wave or high-five instead",
            "I must hug everyone even when uncomfortable",
            "Hide and never say anything",
          ],
          optionPictures: ["wave", "hug", "secret"],
          correctIndex: 0,
          explanation: "You are the boss of your body, and kind people respect your choice!",
        },
        {
          id: "c1-q2",
          safetyTopic: "body_autonomy",
          question: "Who gets to decide who hugs or tickles you?",
          options: [
            "Only older kids",
            "You do — your body belongs to you",
            "Whoever asks loudest",
          ],
          optionPictures: ["secret", "shield", "hug"],
          correctIndex: 1,
          explanation: "Your body belongs to you, and your boundaries matter.",
        },
        {
          id: "c1-q3",
          safetyTopic: "saying_no",
          question: "If someone breaks a body rule, what should you do right away?",
          options: [
            "Say 'No!' and tell a safe grown-up",
            "Keep it quiet",
            "Blame yourself",
          ],
          optionPictures: ["adult", "secret", "stop"],
          correctIndex: 0,
          explanation: "Speaking up to a safe parent or teacher keeps you protected.",
        },
      ],
    },
    {
      id: "child-2",
      order: 2,
      moduleId: "child-mod-1",
      moduleTitle: "Family Club Levels 1–3",
      title: "Level 2: Safe and Unsafe Secrets / Saying No",
      shortDescription:
        "Tell the difference between happy surprises and unsafe secrets, and practice saying no.",
      moduleTag: "Safe & Unsafe Secrets",
      durationMinutes: 7,
      xpReward: 120,
      status: "current",
      progressPercent: 50,
      illustrationType: "boundaries",
      offlineReady: true,
      learningObjectives: [
        "Tell happy surprises apart from unsafe secrets.",
        "Know that safe grown-ups never get mad when you tell an unsafe secret.",
        "Practice saying 'No!' clearly and walking to a safe helper.",
      ],
      slides: [
        {
          title: "1. What is a happy surprise?",
          body: "A happy surprise is something fun that everyone finds out soon—like hiding a birthday drawing for your mom or planning a family celebration!",
          simpleBody: "A happy surprise makes people smile soon, like a birthday card.",
          keyTakeaway: "Happy surprises do not last forever and make people feel joyful.",
        },
        {
          title: "2. Never keep an unsafe secret",
          body: "If anyone says 'Don't tell your mom, dad, or teacher,' especially if it makes your tummy feel worried, that is an unsafe secret. Tell a safe grown-up right away!",
          simpleBody: "If someone says 'do not tell your parents', tell a safe grown-up right away.",
          keyTakeaway: "Safe grown-ups are never mad when you tell them an unsafe secret.",
        },
        {
          title: "3. Saying 'No!' in a strong voice",
          body: "If someone asks you to do something unsafe or keep a scary secret, say 'No, stop!' and walk straight to a parent, grandparent, or teacher.",
          simpleBody: "Say 'No, stop!' and go straight to a trusted adult.",
          keyTakeaway: "Your voice is strong and safe helpers listen.",
        },
      ],
      activity: {
        type: "scenario",
        title: "Surprise or Unsafe Secret?",
        prompt:
          "Someone says: 'Don't tell your parents about this, or you will get in trouble.' What is that?",
        choices: [
          {
            label: "An unsafe secret — tell my parent or teacher right away",
            feedback: "Yes! Anything using fear or 'don't tell' is an unsafe secret.",
          },
          {
            label: "A happy surprise",
            feedback: "Not quite—happy surprises never make us feel worried or threatened.",
          },
        ],
      },
      transcript:
        "Lumi explains: Happy surprises are fun and shared soon! Unsafe secrets make your tummy feel worried. Never keep an unsafe secret—say No and tell a safe grown-up.",
      quiz: [
        {
          id: "c2-q1",
          safetyTopic: "unsafe_secrets",
          question:
            "Someone says 'Keep this a secret from your parents or you will get in trouble.' What should you do?",
          options: [
            "Keep the secret quiet from my parents",
            "Tell my parent or teacher right away",
            "Wait and see next year",
          ],
          optionPictures: ["secret", "adult", "gift"],
          correctIndex: 1,
          explanation:
            "Unsafe secrets should never be kept from parents or trusted adults.",
        },
        {
          id: "c2-q2",
          safetyTopic: "unsafe_secrets",
          question: "Which one is a happy surprise?",
          options: [
            "Hiding a birthday card for Mom until tonight",
            "Being told never to tell Dad about a scary touch",
            "Keeping a threat quiet",
          ],
          optionPictures: ["gift", "secret", "stop"],
          correctIndex: 0,
          explanation: "Happy surprises are joyful and shared soon with family.",
        },
        {
          id: "c2-q3",
          safetyTopic: "saying_no",
          question: "What is a strong, safe way to answer an unsafe request?",
          options: [
            "Say 'No!' clearly and walk to a safe grown-up",
            "Smile and agree anyway",
            "Stay silent so nobody notices",
          ],
          optionPictures: ["stop", "hug", "secret"],
          correctIndex: 0,
          explanation: "Saying 'No!' and moving to a trusted adult keeps you safe.",
        },
      ],
    },
    {
      id: "child-3",
      order: 3,
      moduleId: "child-mod-1",
      moduleTitle: "Family Club Levels 1–3",
      title: "Level 3: Respect and Being a Protector",
      shortDescription:
        "How kindness, listening to 'stop', and boys and fathers modeling respect keep everyone safe.",
      moduleTag: "Respect & Protectors",
      durationMinutes: 7,
      xpReward: 150,
      status: "locked",
      progressPercent: 0,
      illustrationType: "peer",
      offlineReady: true,
      learningObjectives: [
        "Stop right away whenever a friend says 'stop'.",
        "See how boys and fathers protect safety through kindness and respect.",
        "Speak up to a trusted adult when someone is treated unfairly.",
      ],
      slides: [
        {
          title: "1. Hands are for helping, not hurting",
          body: "Good friends use gentle hands and kind words. When anyone says 'stop' during play, a respectful friend stops right away.",
          simpleBody: "Use gentle hands and stop right away when a friend says 'stop'.",
          keyTakeaway: "Listening to 'stop' makes play safe for everyone.",
        },
        {
          title: "2. Boys and fathers as kind protectors",
          body: "Real strength is caring for others! Boys and fathers show courage when they respect everyone's boundaries, share chores kindly, and never tease or push.",
          simpleBody: "Boys and fathers are strong protectors when they are kind and listen.",
          keyTakeaway: "Respect and gentleness are signs of true strength.",
        },
        {
          title: "3. Stand up safely for friends",
          body: "If you see someone being teased or hurt, say 'That is not kind, stop!' or bring a parent or teacher to help.",
          simpleBody: "Say 'That is not kind' or bring a teacher or parent to help.",
          keyTakeaway: "Protectors care for classmates and siblings safely.",
        },
      ],
      activity: {
        type: "scenario",
        title: "Being a Kind Protector",
        prompt:
          "On the playground, a boy sees a classmate being pushed and teased. What shows real strength?",
        choices: [
          {
            label: "Stand with the classmate and call a teacher or parent to help",
            feedback: "Yes! Real protectors use kindness and get safe adult help.",
          },
          {
            label: "Laugh along so nobody teases him",
            feedback: "Joining in hurts others. Standing up kindly or calling a teacher shows real strength.",
          },
        ],
      },
      transcript:
        "Lumi says: Respect and kindness make us protectors! When anyone says stop, we listen. Boys and fathers help build safe homes through respect and care.",
      quiz: [
        {
          id: "c3-q1",
          safetyTopic: "respect_protector",
          question: "When a friend says 'Stop!' during a game, what should a respectful kid do?",
          options: [
            "Stop right away and listen",
            "Keep pushing as a joke",
            "Ignore them",
          ],
          optionPictures: ["stop", "hug", "secret"],
          correctIndex: 0,
          explanation: "Listening immediately when someone says 'stop' shows respect.",
        },
        {
          id: "c3-q2",
          safetyTopic: "respect_protector",
          question: "How do boys and fathers show they are real protectors?",
          options: [
            "By shouting louder than others",
            "By being kind, listening, and respecting everyone's boundaries",
            "By forcing others to obey",
          ],
          optionPictures: ["secret", "respect", "stop"],
          correctIndex: 1,
          explanation: "True strength means respecting boundaries and caring for others.",
        },
        {
          id: "c3-q3",
          safetyTopic: "respect_protector",
          question: "If you see someone being teased or treated unfairly, what helps safely?",
          options: [
            "Check on them and ask a parent or teacher for help",
            "Join in the teasing",
            "Film it",
          ],
          optionPictures: ["help", "stop", "secret"],
          correctIndex: 0,
          explanation: "Supporting friends and involving a trusted adult keeps everyone safe.",
        },
      ],
    },
  ],
  privateReflections: [],
  badges: [
    {
      id: "cb-1",
      title: "Level 1: Body Boss",
      description: "Completed Level 1: My body belongs to me.",
      earned: true,
      earnedDate: "Nov 27",
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "cb-2",
      title: "Level 2: Safe Voice",
      description: "Completed Level 2: Safe and unsafe secrets / saying no.",
      earned: false,
      iconName: "shield",
      xpBonus: 75,
    },
    {
      id: "cb-3",
      title: "Level 3: Kind Protector",
      description: "Completed Level 3: Respect and being a protector.",
      earned: false,
      iconName: "users",
      xpBonus: 100,
    },
    {
      id: "cb-4",
      title: "Family Streak",
      description: "Completed a weekly Family Mission together!",
      earned: false,
      iconName: "flame",
      xpBonus: 120,
    },
  ],
  communityPosts: [
    {
      id: "cp-1",
      anonymousAuthor: "SunnyLion5",
      avatarColor: "bg-eswas-coral",
      category: "Personal Safety",
      content:
        "Today I drew my 5-finger Safe Helper hand with my mom and dad and put it on our wall!",
      reactions: 19,
      userReacted: true,
      commentCount: 1,
      timestamp: "3h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "cc-1",
          author: "StarOwl9",
          text: "My dad and I practiced wave-or-high-five greetings too!",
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
      name: "Verified Local Support Contacts",
      role: "Placeholder — Verify Before Deployment",
      description:
        "Placeholder notice: Replace this card with officially verified local Ethiopian child-protection helplines and registered support organizations before deployment.",
      contactLabel: "[Placeholder: Verify official local helpline before deployment]",
      availability: "Admin verification required",
      isVerificationNotice: true,
    },
  ],
  voluntarySupportRequests: [],
  notifications: [
    {
      id: "cn-1",
      title: "Level 2 Story Ready!",
      description: "Play Level 2: Safe and unsafe secrets / saying no.",
      timeAgo: "30m ago",
      read: false,
      type: "lesson",
    },
  ],
};
