import { ChildLearningPath, LessonItem } from "@/types/dashboard";
import { childProfileData } from "./child";

export const CHILD_PATH_META: Record<
  ChildLearningPath,
  {
    id: ChildLearningPath;
    title: string;
    shortTitle: string;
    badgeLabel: string;
    emoji: string;
    description: string;
    shortDescription: string;
    highlight: string;
  }
> = {
  girls: {
    id: "girls",
    title: "Girls' Learning Path",
    shortTitle: "Girls' Path",
    badgeLabel: "Girls' Path",
    emoji: "🌸",
    description:
      "Builds confidence, body safety, personal rights, spotting unfair behavior, and speaking up to trusted adults.",
    shortDescription:
      "Builds confidence, body safety, personal rights, spotting unfair behavior, and speaking up to trusted adults.",
    highlight: "Shared safety foundation + 5 Girls' empowerment lessons",
  },
  boys: {
    id: "boys",
    title: "Boys' Learning Path",
    shortTitle: "Boys' Path",
    badgeLabel: "Boys' Path",
    emoji: "🦁",
    description:
      "6 modules on understanding feelings, body safety, emotional well-being, spotting danger, respect, and speaking up.",
    shortDescription:
      "6 modules on understanding feelings, body safety, emotional well-being, spotting danger, respect, and speaking up.",
    highlight: "Shared safety foundation + 6 Boys' safety & respect modules",
  },
};

const SHARED_EXTRA_LESSON: LessonItem = {
  id: "child-shared-4",
  order: 4,
  moduleId: "shared-foundation",
  moduleTitle: "Shared Safety Foundation",
  learningPathScope: "shared",
  title: "Spotting Unsafe Moments & Trusted Helpers",
  shortDescription:
    "Recognize early warning feelings, practice empathy in friendships, and reach safe grown-ups right away.",
  moduleTag: "Shared Foundation",
  durationMinutes: 6,
  xpReward: 110,
  status: "locked",
  progressPercent: 0,
  illustrationType: "support",
  offlineReady: true,
  learningObjectives: [
    "Notice body clues like a fluttery tummy when something feels unsafe.",
    "Practice kind, equal friendships where everyone's 'no' is respected.",
    "Move to a safe place and tell a trusted adult—never handle danger alone.",
  ],
  slides: [
    {
      title: "1. Listening to your inner warning bell",
      body: "Our bodies give us helpful clues! If your tummy feels tight or you feel confused or worried around someone, that is a signal to step back and go near a trusted adult.",
      simpleBody: "If your tummy feels worried, move to a safe adult right away.",
      keyTakeaway: "Your feelings are smart signals that help keep you safe.",
    },
    {
      title: "2. Kind friends listen to 'No'",
      body: "Girls and boys deserve equal respect. In healthy friendships, everyone shares turns, uses kind words, and stops immediately when anyone says 'No' or 'Stop'.",
      simpleBody: "Kind friends share, use gentle words, and always listen to 'No'.",
      keyTakeaway: "Equality and empathy make playtime safe for every child.",
    },
    {
      title: "3. Move to safety and tell a helper",
      body: "You never have to fix an unsafe problem by yourself. Walk away to a bright, safe place where safe grown-ups are—like a parent, teacher, or grandparent—and tell them what happened.",
      simpleBody: "Walk to a safe place and tell a parent or teacher right away.",
      keyTakeaway: "Moving to safety and telling a helper is always the right step.",
    },
  ],
  activity: {
    type: "sorting",
    title: "Safe Choice Check",
    prompt:
      "During a game, someone keeps grabbing your cap even after you say 'Stop!' and you start feeling upset. What is the safest move?",
    choices: [
      {
        label: "Walk away to a parent, teacher, or playground supervisor and tell them",
        feedback: "Great choice! Moving to a safe adult gets you help without arguing alone.",
      },
      {
        label: "Stay silent and keep playing even though it hurts my feelings",
        feedback: "You deserve respect! Always walk to a safe grown-up if someone ignores 'Stop!'.",
      },
    ],
  },
  transcript:
    "Lumi says: When something feels wrong, listen to your warning bell. Move to a safe place and tell a trusted grown-up right away. Kind friends respect everyone's 'No'.",
  quiz: [
    {
      id: "cs4-q1",
      safetyTopic: "saying_no",
      question: "If a situation makes your tummy feel worried or scared, what should you do?",
      options: [
        "Move to a safe place and tell a trusted adult",
        "Try to fix a scary adult problem all alone",
        "Hide it forever",
      ],
      optionPictures: ["adult", "stop", "secret"],
      correctIndex: 0,
      explanation: "Moving away to safety and telling a trusted adult protects you.",
    },
    {
      id: "cs4-q2",
      safetyTopic: "respect_protector",
      question: "Who deserves respect and kindness during games and at school?",
      options: [
        "Only the loudest players",
        "Both girls and boys equally",
        "Only older kids",
      ],
      optionPictures: ["stop", "respect", "wave"],
      correctIndex: 1,
      explanation: "Every child—girl or boy—deserves equal kindness and respect.",
    },
    {
      id: "cs4-q3",
      safetyTopic: "body_autonomy",
      question: "What makes a friendship healthy?",
      options: [
        "Listening when a friend says 'No' and sharing kindly",
        "Forcing friends to do things they dislike",
        "Keeping scary secrets",
      ],
      optionPictures: ["wave", "hug", "secret"],
      correctIndex: 0,
      explanation: "Healthy friends respect boundaries and never force or threaten.",
    },
  ],
};

export const SHARED_CHILD_LESSONS: LessonItem[] = [
  ...childProfileData.lessons.map((lesson) => ({
    ...lesson,
    moduleId: "shared-foundation",
    moduleTitle: "Shared Safety Foundation",
    learningPathScope: "shared" as const,
  })),
  SHARED_EXTRA_LESSON,
];

export const GIRLS_PATH_LESSONS: LessonItem[] = [
  {
    id: "girl-1",
    order: 5,
    moduleId: "girls-confidence",
    moduleTitle: "Girls' Path • Confidence & Self-Worth",
    learningPathScope: "girls",
    title: "Module 1: Confidence & My Strong Voice",
    shortDescription:
      "Celebrate your worth, believe in your voice, and practice speaking clearly with pride.",
    moduleTag: "Girls' Path • Confidence",
    durationMinutes: 6,
    xpReward: 120,
    status: "locked",
    progressPercent: 0,
    illustrationType: "story",
    offlineReady: true,
    learningObjectives: [
      "Know that your thoughts, dreams, and feelings matter just as much as anyone else's.",
      "Practice speaking in a calm, strong voice when expressing a choice.",
    ],
    slides: [
      {
        title: "1. Your voice has value",
        body: "Hanna loved asking questions in class, even when she felt shy. Her teacher reminded her: 'Girls have big ideas, and your voice deserves to be heard!'",
        simpleBody: "Your ideas and voice are important and deserve to be heard.",
        keyTakeaway: "You are valuable, capable, and worthy of respect every day.",
      },
      {
        title: "2. Practicing a confident voice",
        body: "Standing tall, looking safely toward a listener, and saying 'I don't like that' or 'Please give me space' helps people understand your boundaries clearly.",
        simpleBody: "Stand tall and say clearly, 'I don't like that' or 'Please stop.'",
        keyTakeaway: "Saying what you need is polite and strong—never rude.",
      },
      {
        title: "3. Believing in your strengths",
        body: "Whether you love reading, running, math, or art, you deserve encouragement and safety to grow without anyone putting you down.",
        simpleBody: "You deserve safety and encouragement to learn and shine.",
        keyTakeaway: "Confidence grows when we respect ourselves and our gifts.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Strong Voice Practice",
      prompt:
        "Someone teases you and says girls shouldn't lead the group game. How can you feel proud and respond safely?",
      choices: [
        {
          label: "Say calmly, 'Everyone gets a turn to lead!' and ask the teacher to keep turns fair",
          feedback: "Wonderful! You stood up for fairness and involved a safe adult.",
        },
        {
          label: "Stop playing forever because maybe they are right",
          feedback: "Never shrink yourself—girls and boys have equal right to lead and play!",
        },
      ],
    },
    transcript:
      "Lumi says: Your voice has power and value! Stand tall, speak clearly, and remember that you deserve fairness and respect everywhere.",
    quiz: [
      {
        id: "g1-q1",
        safetyTopic: "respect_protector",
        question: "Why does your voice matter at home and school?",
        options: [
          "Because every girl's thoughts, safety, and choices have equal value",
          "Only grown-ups have ideas that matter",
          "It is better to stay quiet when treated unfairly",
        ],
        optionPictures: ["respect", "secret", "stop"],
        correctIndex: 0,
        explanation: "Every girl's voice, ideas, and safety matter equally.",
      },
      {
        id: "g1-q2",
        safetyTopic: "saying_no",
        question: "If someone crosses your boundary, is it rude to say 'Please stop'?",
        options: [
          "No — speaking clearly about your boundary is strong and safe",
          "Yes — you should never say stop",
          "Only if nobody is watching",
        ],
        optionPictures: ["stop", "hug", "secret"],
        correctIndex: 0,
        explanation: "Using a clear voice to set boundaries is healthy and smart.",
      },
      {
        id: "g1-q3",
        safetyTopic: "respect_protector",
        question: "Who can support your goals and safety at school?",
        options: [
          "Trusted teachers, parents, and supportive friends",
          "Nobody",
          "Someone who puts you down",
        ],
        optionPictures: ["adult", "secret", "stop"],
        correctIndex: 0,
        explanation: "Safe adults and kind friends cheer for your growth and safety.",
      },
    ],
  },
  {
    id: "girl-2",
    order: 6,
    moduleId: "girls-body-safety",
    moduleTitle: "Girls' Path • Body Safety & Boundaries",
    learningPathScope: "girls",
    title: "Module 2: My Body Rules & Safe Space",
    shortDescription:
      "Understand personal space bubbles, safe clothing privacy, and respecting comfort choices.",
    moduleTag: "Girls' Path • Body Safety",
    durationMinutes: 6,
    xpReward: 120,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    learningObjectives: [
      "Describe your personal space bubble and private body rules.",
      "Know that gifts or compliments never buy permission to break a body rule.",
    ],
    slides: [
      {
        title: "1. Your personal space bubble",
        body: "Imagine an invisible bubble around your body. You decide who steps inside for a hug or handshake—and you can change your mind anytime.",
        simpleBody: "You have an invisible space bubble. You choose who gives you a hug.",
        keyTakeaway: "Your body space belongs to you, even with people you know.",
      },
      {
        title: "2. Gifts never buy body rules",
        body: "If anyone offers candy, money, or a ride and asks you to break a body rule or keep it quiet, say 'No!' and walk straight to a trusted adult.",
        simpleBody: "Never trade a body rule for candy, gifts, or money.",
        keyTakeaway: "Real kindness never comes with unsafe conditions or secrets.",
      },
      {
        title: "3. Move to a safe helper",
        body: "If anyone makes your space feel uncomfortable, step away into a room or place with safe people and tell a parent, aunt, or teacher right away.",
        simpleBody: "Step away to safe people and tell a trusted grown-up.",
        keyTakeaway: "Safe grown-ups always protect your boundaries.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Personal Space Bubble",
      prompt:
        "A neighbor offers a sweet snack and asks you to sit alone inside a quiet room where nobody can see. What should you do?",
      choices: [
        {
          label: "Say 'No thank you!', stay where safe people are, and tell my parent",
          feedback: "Smart and safe! Always stay in open places and tell your parent right away.",
        },
        {
          label: "Go inside quietly so I don't seem impolite",
          feedback: "Your safety comes first—never go somewhere isolated just to be polite.",
        },
      ],
    },
    transcript:
      "Lumi explains: Your space bubble protects you! Gifts or snacks never change your body rules. Always stay near safe people and tell your parent if anything feels strange.",
    quiz: [
      {
        id: "g2-q1",
        safetyTopic: "body_autonomy",
        question: "If someone gives you a gift, do you have to give them a hug or let them touch you?",
        options: [
          "No — gifts never take away my right to say no",
          "Yes — you owe them a hug",
          "Only if it is expensive",
        ],
        optionPictures: ["shield", "gift", "hug"],
        correctIndex: 0,
        explanation: "You always control your body, regardless of gifts or favors.",
      },
      {
        id: "g2-q2",
        safetyTopic: "saying_no",
        question: "What should you do if someone asks you to go somewhere private away from your family?",
        options: [
          "Say 'No!' and walk straight back to my parent or safe adult",
          "Follow them quietly",
          "Wait without telling anyone",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Stay in safe, visible places and tell a trusted adult immediately.",
      },
      {
        id: "g2-q3",
        safetyTopic: "body_autonomy",
        question: "Can you change your mind if a game of tickling stops feeling fun?",
        options: [
          "Yes — saying 'Stop' means everyone must stop right away",
          "No — you have to keep laughing",
          "Only after five minutes",
        ],
        optionPictures: ["stop", "hug", "wave"],
        correctIndex: 0,
        explanation: "Comfort can change anytime, and 'Stop' must always be respected.",
      },
    ],
  },
  {
    id: "girl-3",
    order: 7,
    moduleId: "girls-spotting-behavior",
    moduleTitle: "Girls' Path • Recognizing Inappropriate Behavior",
    learningPathScope: "girls",
    title: "Module 3: Spotting Tricks & Unkind Pressure",
    shortDescription:
      "Recognize guilt-tripping, unfair pressure, and uncomfortable words or touches early.",
    moduleTag: "Girls' Path • Awareness",
    durationMinutes: 6,
    xpReward: 120,
    status: "locked",
    progressPercent: 0,
    illustrationType: "consent",
    offlineReady: true,
    learningObjectives: [
      "Spot pressure phrases like 'If you like me, keep this quiet' or 'Nobody will believe you'.",
      "Know that those phrases are tricks and safe adults WILL believe and protect you.",
    ],
    slides: [
      {
        title: "1. What do tricks sound like?",
        body: "Sometimes someone tries unfair pressure, saying 'Don't tell your mom' or 'You'll get in trouble if you speak up.' Those words are warning signs of a trick.",
        simpleBody: "Phrases like 'don't tell' or 'nobody will believe you' are unsafe tricks.",
        keyTakeaway: "Safe adults never use fear or secrecy to control you.",
      },
      {
        title: "2. Safe adults believe you",
        body: "Even if someone claims 'Your parents will be mad at you,' that is not true. Loving parents, teachers, and safe helpers want to know and will protect you.",
        simpleBody: "Parents and teachers want to protect you and will listen kindly.",
        keyTakeaway: "You are never to blame for someone else's wrong choice.",
      },
      {
        title: "3. Step back and get help",
        body: "You never need to argue with someone who is pressuring you. Move away to a safe room, school office, or trusted family member and tell them.",
        simpleBody: "Do not argue—walk away to safety and tell a trusted adult.",
        keyTakeaway: "Moving to safety first keeps you protected.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Spot the Trick",
      prompt:
        "Someone says: 'If you tell your mom I broke your boundary rule, she will be angry at you.' What is the truth?",
      choices: [
        {
          label: "That is a trick — Mom will NOT be angry at me and wants to keep me safe",
          feedback: "Exactly right! Safe grown-ups are never angry when you report unsafe behavior.",
        },
        {
          label: "Maybe Mom will punish me so I should stay quiet",
          feedback: "That is the trick they want you to believe. Always tell a safe grown-up!",
        },
      ],
    },
    transcript:
      "Lumi reminds you: If anyone says nobody will believe you or threatens trouble if you tell, that is an unsafe trick. Move away safely and tell a trusted adult.",
    quiz: [
      {
        id: "g3-q1",
        safetyTopic: "unsafe_secrets",
        question: "If someone says 'You will get in trouble if you tell your parents,' what is that?",
        options: [
          "An unsafe trick — I should tell my parents or teacher anyway",
          "Good advice",
          "A fun surprise",
        ],
        optionPictures: ["adult", "secret", "gift"],
        correctIndex: 0,
        explanation: "Threats to keep quiet are warning signs; tell a safe adult right away.",
      },
      {
        id: "g3-q2",
        safetyTopic: "saying_no",
        question: "If someone makes you feel uncomfortable, should you stay and argue alone?",
        options: [
          "No — move straight to a safe place with trusted adults",
          "Yes — stay alone until they apologize",
          "Keep quiet until next month",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Always move to safety and seek trusted adult help rather than confronting alone.",
      },
      {
        id: "g3-q3",
        safetyTopic: "unsafe_secrets",
        question: "Whose fault is it if an older person breaks a safety rule?",
        options: [
          "Never the child's fault",
          "The child's fault for being polite",
          "Nobody's concern",
        ],
        optionPictures: ["shield", "stop", "secret"],
        correctIndex: 0,
        explanation: "A child is NEVER at fault when someone breaks a safety rule.",
      },
    ],
  },
  {
    id: "girl-4",
    order: 8,
    moduleId: "girls-rights",
    moduleTitle: "Girls' Path • Understanding Personal Rights",
    learningPathScope: "girls",
    title: "Module 4: My Rights Matter Every Day",
    shortDescription:
      "Learn about every girl's right to safety, education, dignity, and respectful care.",
    moduleTag: "Girls' Path • Rights",
    durationMinutes: 6,
    xpReward: 130,
    status: "locked",
    progressPercent: 0,
    illustrationType: "rights",
    offlineReady: true,
    learningObjectives: [
      "Know that girls have the right to learn, play, be healthy, and stay safe from harm.",
      "Understand that no custom or excuse makes hurting a child okay.",
    ],
    slides: [
      {
        title: "1. Rights belong to every child",
        body: "From the day you are born, you have rights! You have the right to go to school, be cared for kindly, and have your body and feelings respected.",
        simpleBody: "Every girl has the right to school, kindness, and safety.",
        keyTakeaway: "Rights protect your body, mind, and future.",
      },
      {
        title: "2. Fair treatment at home and school",
        body: "Girls and boys both deserve time to study, rest, and play. Nobody should tell a girl she is worth less or cannot dream big.",
        simpleBody: "Girls and boys both deserve time to learn, play, and dream big.",
        keyTakeaway: "Equal respect helps families and communities thrive.",
      },
      {
        title: "3. Adults have a duty to protect rights",
        body: "Parents, teachers, and community leaders have a responsibility to protect children's safety. When a right is broken, speaking to a safe adult activates protection.",
        simpleBody: "Safe adults have a duty to protect your rights when you speak up.",
        keyTakeaway: "Asking for protection is using your rights.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Child Rights Check",
      prompt: "Which of these is a right every girl has in Ethiopia and everywhere?",
      choices: [
        {
          label: "The right to attend school, feel safe, and be treated with dignity",
          feedback: "Yes! Every girl has the right to education, safety, and respect.",
        },
        {
          label: "Only boys have the right to finish school",
          feedback: "Not true—girls and boys have equal rights to learn and stay safe!",
        },
      ],
    },
    transcript:
      "Lumi says: Every girl has rights to safety, learning, and dignity. Safe grown-ups are here to protect your rights whenever you need help.",
    quiz: [
      {
        id: "g4-q1",
        safetyTopic: "respect_protector",
        question: "Which statement about children's rights is true?",
        options: [
          "Both girls and boys have equal rights to safety and schooling",
          "Only older kids have rights",
          "Rights disappear when someone feels shy",
        ],
        optionPictures: ["respect", "stop", "secret"],
        correctIndex: 0,
        explanation: "Every child has equal rights to safety, respect, and education.",
      },
      {
        id: "g4-q2",
        safetyTopic: "body_autonomy",
        question: "Does a girl have the right to live free from hurting or scary touch?",
        options: [
          "Yes — protecting children from harm is a basic right",
          "Only at school",
          "No",
        ],
        optionPictures: ["shield", "stop", "secret"],
        correctIndex: 0,
        explanation: "Children have the right to safety at home, school, and in the community.",
      },
      {
        id: "g4-q3",
        safetyTopic: "saying_no",
        question: "Who has the job of protecting a child's rights?",
        options: [
          "Trusted adults like parents, teachers, and community helpers",
          "Only the child by herself",
          "Nobody",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Safe adults and institutions share the duty to protect children.",
      },
    ],
  },
  {
    id: "girl-5",
    order: 9,
    moduleId: "girls-speaking-up",
    moduleTitle: "Girls' Path • Self-Protection & Trusted Adults",
    learningPathScope: "girls",
    title: "Module 5: Moving to Safety & Finding Trusted Helpers",
    shortDescription:
      "Practice your 3-step safety plan: say No, move to a safe adult, and keep telling until helped.",
    moduleTag: "Girls' Path • Trusted Helpers",
    durationMinutes: 6,
    xpReward: 140,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    learningObjectives: [
      "Practice the 3-step plan: Say No (if safe), Move to Safety, Tell a Trusted Adult.",
      "Know to keep telling another safe helper if the first adult is busy.",
    ],
    slides: [
      {
        title: "1. Your 3-step safety plan",
        body: "Step 1: Say 'No!' if safe. Step 2: Walk or run straight to a safe, open place where trusted adults are. Step 3: Tell a safe adult what happened right away.",
        simpleBody: "Say No, go to a safe place, and tell a trusted grown-up.",
        keyTakeaway: "Never confront danger alone—always move to safety first.",
      },
      {
        title: "2. Your 5-finger Safe Helper circle",
        body: "Remember your 5 helpers: a parent, a grandparent, a teacher, a trusted aunt or uncle, or a school counselor/health worker. Having 5 names means you always have someone to tell.",
        simpleBody: "Keep 5 safe helpers in mind: parents, family, and teachers.",
        keyTakeaway: "You are surrounded by helpers who care.",
      },
      {
        title: "3. Keep telling until someone helps",
        body: "If the first adult is busy or didn't hear clearly, do not give up! Go straight to your next safe helper and say, 'Please listen—this is important.'",
        simpleBody: "If one adult is busy, tell your next safe helper right away.",
        keyTakeaway: "Keep speaking up until a safe adult helps you.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Safety Plan Action",
      prompt:
        "You try to tell an adult at a busy gathering about something worrying, and they say 'Wait a minute, I'm cooking.' What should you do?",
      choices: [
        {
          label: "Go right away to another trusted helper on my 5-finger list and ask them to listen",
          feedback: "Great thinking! Keep telling another trusted adult until you are heard.",
        },
        {
          label: "Give up and never tell anyone",
          feedback: "Never give up! Keep telling another safe helper on your 5-finger list.",
        },
      ],
    },
    transcript:
      "Lumi cheers: You did it! Remember your 3 steps: Say No, move to safety, and tell a trusted helper—and keep telling until someone listens and helps.",
    quiz: [
      {
        id: "g5-q1",
        safetyTopic: "saying_no",
        question: "What should you do if an adult is too busy to listen when you need help?",
        options: [
          "Tell another trusted adult on your Safe Helpers list right away",
          "Stay silent forever",
          "Try to handle a scary person by yourself",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Always keep telling trusted adults until someone listens and helps.",
      },
      {
        id: "g5-q2",
        safetyTopic: "saying_no",
        question: "Should a child try to fight or confront a dangerous adult alone?",
        options: [
          "No — move away to a safe place and tell a trusted adult",
          "Yes — try to handle it alone",
          "Wait until tomorrow",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Moving to safety and telling a safe adult is always the safest step.",
      },
      {
        id: "g5-q3",
        safetyTopic: "respect_protector",
        question: "Who belongs on your 5-finger Safe Helpers hand?",
        options: [
          "Trusted adults like parents, teachers, grandparents, and counselors",
          "Strangers who ask for secrets",
          "Someone who scares you",
        ],
        optionPictures: ["adult", "secret", "stop"],
        correctIndex: 0,
        explanation: "Safe Helpers are trusted grown-ups who protect and listen to you.",
      },
    ],
  },
];

export const BOYS_PATH_LESSONS: LessonItem[] = [
  {
    id: "boy-1",
    order: 5,
    moduleId: "boys-mod-1",
    moduleTitle: "Module 1: Understanding Myself",
    learningPathScope: "boys",
    title: "Module 1: Understanding Myself & My Feelings",
    shortDescription:
      "Recognize emotions like fear, sadness, anger, and confusion—and learn why asking for help shows real strength.",
    moduleTag: "Module 1 • Understanding Myself",
    durationMinutes: 6,
    xpReward: 120,
    status: "locked",
    progressPercent: 0,
    illustrationType: "story",
    offlineReady: true,
    learningObjectives: [
      "Name feelings including fear, sadness, anger, worry, and confusion.",
      "Build healthy confidence and self-worth.",
      "Know that asking for help is wise and brave—never a weakness.",
    ],
    slides: [
      {
        title: "1. Every boy has all kinds of feelings",
        body: "Dawit felt nervous before a big football match and sad when he missed a pass. His older brother told him: 'Every boy feels fear, sadness, anger, and confusion sometimes. Feelings give us helpful messages!'",
        simpleBody: "Boys feel happy, sad, scared, angry, and confused—all feelings are normal.",
        keyTakeaway: "All feelings are normal human signals, not something to hide.",
      },
      {
        title: "2. Expressing big feelings safely",
        body: "When anger or fear grows big, hitting or hiding alone does not help. Taking three slow breaths, naming the feeling ('I feel worried' or 'I feel frustrated'), and talking calmly helps your mind feel steady.",
        simpleBody: "Take slow breaths and use words like 'I feel sad' or 'I feel worried.'",
        keyTakeaway: "Using words instead of hurting hands shows true self-control.",
      },
      {
        title: "3. Asking for help is strength, not weakness",
        body: "Just like a goalkeeper calls on defenders, asking a parent, uncle, or teacher for help when confused or scared is smart teamwork—never weakness.",
        simpleBody: "Asking a parent or teacher for help is brave and smart—never weak.",
        keyTakeaway: "Strong boys ask trusted adults for help whenever they need it.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Emotion Recognition Check",
      prompt:
        "Your tummy feels tight, your hands are sweaty, and you feel confused about what an older kid told you. Which feeling is this, and what helps?",
      choices: [
        {
          label: "Worried or confused — tell a parent or teacher so I don't carry it alone",
          feedback: "Great emotion check! Naming worry or confusion and telling a trusted adult helps right away.",
        },
        {
          label: "Pretend I have zero feelings because boys shouldn't feel scared",
          feedback: "Every boy feels scared or confused sometimes—talking to a safe adult is real courage!",
        },
      ],
    },
    transcript:
      "Lumi says: Fear, sadness, anger, and confusion happen to every boy. Naming your feelings and asking a trusted adult for help is real strength—never weakness.",
    quiz: [
      {
        id: "b1-q1",
        safetyTopic: "respect_protector",
        question: "What does it show when a boy asks a parent or teacher for help?",
        options: [
          "Courage and smart self-care",
          "Weakness",
          "That he cannot be brave",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Asking trusted adults for help takes courage and keeps you safe.",
      },
      {
        id: "b1-q2",
        safetyTopic: "respect_protector",
        question: "Is it okay for a boy to feel sad, scared, or confused?",
        options: [
          "Yes — every person has those feelings and can talk about them safely",
          "No — boys should only show anger",
          "Only babies feel scared",
        ],
        optionPictures: ["respect", "stop", "secret"],
        correctIndex: 0,
        explanation: "All emotions are normal for boys and girls alike.",
      },
      {
        id: "b1-q3",
        safetyTopic: "saying_no",
        question: "What is a healthy way to handle anger or frustration?",
        options: [
          "Take slow breaths and talk to a trusted adult",
          "Push or shout at friends",
          "Bottle it up and never tell anyone",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Breathing calmly and talking to a safe grown-up keeps everyone safe.",
      },
    ],
  },
  {
    id: "boy-2",
    order: 6,
    moduleId: "boys-mod-2",
    moduleTitle: "Module 2: My Body, My Safety",
    learningPathScope: "boys",
    title: "Module 2: My Body, My Safety & Boundaries",
    shortDescription:
      "Personal boundaries and body autonomy apply to boys too—learn safe vs. unsafe secrets and moving to safety.",
    moduleTag: "Module 2 • My Body, My Safety",
    durationMinutes: 6,
    xpReward: 120,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    learningObjectives: [
      "Understand that boys also have full body autonomy and private parts rules.",
      "Spot uncomfortable or inappropriate touching and unsafe secrets.",
      "Move away from uncomfortable situations and seek help from a trusted adult.",
    ],
    slides: [
      {
        title: "1. Boys have body autonomy too",
        body: "Your body belongs to you! Private parts covered by shorts or a swimsuit stay private for boys too. Nobody—whether stranger, older kid, or familiar adult—should touch them or ask to look.",
        simpleBody: "Boys' bodies belong to them. Swimsuit parts are always private.",
        keyTakeaway: "Body safety rules protect boys and girls equally.",
      },
      {
        title: "2. Safe surprises vs. unsafe secrets",
        body: "A surprise birthday gift for Dad is joyful and shared soon. If anyone touches you in an uncomfortable way or says 'Keep this secret between us guys,' that is an unsafe secret—tell a parent immediately.",
        simpleBody: "Never keep a secret about touch or uncomfortable games—tell your parent.",
        keyTakeaway: "Unsafe secrets should always be told to a safe grown-up.",
      },
      {
        title: "3. Get away to safety and tell",
        body: "If a situation feels uncomfortable, you do not have to be polite or stay. Stand up, walk straight to a safe place with trusted adults, and tell your parent or teacher.",
        simpleBody: "Walk away to a safe place and tell your parent or teacher right away.",
        keyTakeaway: "Moving to safety and telling a helper is always the right move.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Boundary Decision",
      prompt:
        "An older cousin wants to play a 'secret game' that breaks a private body rule and tells you not to tell your parents. What should you do?",
      choices: [
        {
          label: "Say 'No!', walk straight back to my parents, and tell them immediately",
          feedback: "Yes! Leaving immediately and telling your parents protects you.",
        },
        {
          label: "Keep quiet because he said it's a boys-only secret",
          feedback: "No secret about body rules is ever okay—always tell a parent right away!",
        },
      ],
    },
    transcript:
      "Lumi says: Boys have body rules too! Private parts stay private, and no 'secret game' should ever be hidden from parents. Always walk to safety and tell a trusted grown-up.",
    quiz: [
      {
        id: "b2-q1",
        safetyTopic: "body_autonomy",
        question: "Do body autonomy and private-parts rules protect boys too?",
        options: [
          "Yes — every boy's body belongs to him",
          "No, only younger sisters",
          "Only at school",
        ],
        optionPictures: ["shield", "stop", "secret"],
        correctIndex: 0,
        explanation: "Every child—boy or girl—has full body autonomy and privacy.",
      },
      {
        id: "b2-q2",
        safetyTopic: "unsafe_secrets",
        question: "If someone asks you to keep an uncomfortable touch secret, what should you do?",
        options: [
          "Move away and tell a trusted parent or teacher right away",
          "Keep it quiet",
          "Wait until next year",
        ],
        optionPictures: ["adult", "secret", "stop"],
        correctIndex: 0,
        explanation: "Never keep an unsafe secret—always tell a safe adult right away.",
      },
      {
        id: "b2-q3",
        safetyTopic: "saying_no",
        question: "If a hug or rough game feels uncomfortable, what can you do?",
        options: [
          "Say 'No thank you, stop!' and step away to a safe adult",
          "Stay quiet so nobody calls you shy",
          "Pretend you like it",
        ],
        optionPictures: ["wave", "hug", "secret"],
        correctIndex: 0,
        explanation: "Saying 'No' and stepping away protects your comfort and safety.",
      },
    ],
  },
  {
    id: "boy-3",
    order: 7,
    moduleId: "boys-mod-3",
    moduleTitle: "Module 3: My Mind Matters",
    learningPathScope: "boys",
    title: "Module 3: My Mind Matters & Standing Against Bullying",
    shortDescription:
      "Care for your emotional well-being, recognize distress, handle bullying or exclusion, and talk to safe adults.",
    moduleTag: "Module 3 • My Mind Matters",
    durationMinutes: 6,
    xpReward: 130,
    status: "locked",
    progressPercent: 0,
    illustrationType: "peer",
    offlineReady: true,
    learningObjectives: [
      "Spot signs of distress when bullying, teasing, or isolation happens.",
      "Know you never have to suffer emotional pressure silently.",
      "Talk to a parent, teacher, or school counselor when your mind feels heavy.",
    ],
    slides: [
      {
        title: "1. Caring for your mind like your body",
        body: "When you scrape a knee, you tell an adult for a bandage. When someone bullies you, leaves you out, or hurts your feelings repeatedly, your mind needs care too!",
        simpleBody: "When teasing or being left out hurts your heart, your mind needs help too.",
        keyTakeaway: "Emotional well-being matters just as much as physical health.",
      },
      {
        title: "2. Bullying and isolation are never okay",
        body: "If classmates mock you, call names, or pressure you to do mean things so you can 'fit in,' remember: real friends never make you feel small or lonely.",
        simpleBody: "Real friends never bully you or pressure you to be unkind.",
        keyTakeaway: "Being excluded or bullied is not your fault.",
      },
      {
        title: "3. Talk to a trusted adult early",
        body: "Notice when your mind feels heavy—like trouble sleeping, not wanting to go to school, or feeling sad all week. Sharing with Mom, Dad, or a teacher brings real relief and solutions.",
        simpleBody: "If you feel sad or worried about school, tell a parent or teacher.",
        keyTakeaway: "Talking to a trusted adult helps lighten heavy feelings.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Mind Check & Bullying Response",
      prompt:
        "Kids at break time keep leaving Sami out and teasing him, and now he feels sad every morning before school. What should Sami do?",
      choices: [
        {
          label: "Tell his parent or teacher how he feels so they can step in and support him",
          feedback: "Right! Trusted adults can stop bullying and support Sami safely.",
        },
        {
          label: "Stay silent and skip meals or stop talking at home",
          feedback: "Keeping distress hidden makes it heavier—telling a trusted adult brings help!",
        },
      ],
    },
    transcript:
      "Lumi says: Your mind matters! If bullying, teasing, or feeling left out makes you sad or stressed, do not carry it alone—talk with your parent or teacher.",
    quiz: [
      {
        id: "b3-q1",
        safetyTopic: "respect_protector",
        question: "What should you do if bullying or teasing makes you feel sad or lonely?",
        options: [
          "Talk to a parent, guardian, or teacher right away",
          "Keep it secret and pretend everything is fine",
          "Bully someone smaller to feel better",
        ],
        optionPictures: ["adult", "secret", "stop"],
        correctIndex: 0,
        explanation: "Sharing distress with a trusted adult helps stop bullying safely.",
      },
      {
        id: "b3-q2",
        safetyTopic: "respect_protector",
        question: "What is peer pressure?",
        options: [
          "When others try to push you into doing something unsafe or unkind to fit in",
          "Helping a classmate carry books",
          "Taking turns fairly",
        ],
        optionPictures: ["stop", "respect", "wave"],
        correctIndex: 0,
        explanation: "Healthy friends never pressure you into unkind or unsafe choices.",
      },
      {
        id: "b3-q3",
        safetyTopic: "saying_no",
        question: "If a friend looks quiet, sad, or left out all week, how can you show care?",
        options: [
          "Sit with them kindly and let a teacher know if they are being bullied",
          "Laugh with the crowd",
          "Ignore them",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Kindness and alerting a safe adult support classmates safely.",
      },
    ],
  },
  {
    id: "boy-4",
    order: 8,
    moduleId: "boys-mod-4",
    moduleTitle: "Module 4: Recognizing Danger",
    learningPathScope: "boys",
    title: "Module 4: Recognizing Manipulation & Online Danger",
    shortDescription:
      "Spot bribes, threats, online tricks, and warning signs—and know how to move to safety immediately.",
    moduleTag: "Module 4 • Recognizing Danger",
    durationMinutes: 6,
    xpReward: 130,
    status: "locked",
    progressPercent: 0,
    illustrationType: "cyber",
    offlineReady: true,
    learningObjectives: [
      "Spot manipulation tactics like bribes, threats, or 'keep this secret from your parents'.",
      "Practice basic kid-safe phone/online safety rules.",
      "Move straight to a safe place and tell a trusted adult—never confront danger alone.",
    ],
    slides: [
      {
        title: "1. Spotting manipulation and threats",
        body: "Sometimes an unsafe person tries bribes (like free game coins, snacks, or rides) or threats ('I will blame you if you tell'). Those are warning signs—real helpers never bribe or threaten kids.",
        simpleBody: "Free gifts with secret rules or threats are danger warning signs.",
        keyTakeaway: "Manipulation uses gifts or fear to try to silence you.",
      },
      {
        title: "2. Online and phone safety for kids",
        body: "When using a phone or tablet, never share your real name, school, home location, or photos with strangers—and never keep an online chat secret from your parents.",
        simpleBody: "Never share photos or locations online, and show parents any weird message.",
        keyTakeaway: "Safe kids keep online spaces open with their parents.",
      },
      {
        title: "3. Never face danger alone",
        body: "If anyone threatens you or asks you to meet somewhere private, do NOT try to fight or argue with them alone. Walk or run straight to a safe place and tell a parent or teacher.",
        simpleBody: "Never argue alone—go straight to a safe place and tell a parent.",
        keyTakeaway: "Moving to safety and telling an adult is the smartest protection.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Online & Offline Warning Signs",
      prompt:
        "Someone in a mobile game offers free points if you send a photo and hide the chat from your parents. What is the safest action?",
      choices: [
        {
          label: "Close the chat immediately and show my parent or guardian",
          feedback: "Smart move! Showing your parent right away stops online tricks safely.",
        },
        {
          label: "Send one quick photo just to get the game points",
          feedback: "Never send photos or hide chats—close the chat and show your parent right away.",
        },
      ],
    },
    transcript:
      "Lumi alerts: Bribes, threats, and secret online chats are danger signs. Never confront an unsafe person alone—move to safety and tell a trusted grown-up immediately.",
    quiz: [
      {
        id: "b4-q1",
        safetyTopic: "unsafe_secrets",
        question: "What is a clear warning sign when someone offers a gift or game reward?",
        options: [
          "They tell you to keep it a secret from your parents",
          "They give it in front of your family",
          "Your parent says thank you",
        ],
        optionPictures: ["secret", "gift", "adult"],
        correctIndex: 0,
        explanation: "Any gift or reward paired with secrecy from parents is a danger warning sign.",
      },
      {
        id: "b4-q2",
        safetyTopic: "saying_no",
        question: "If someone online asks where you live or asks for a photo, what should you do?",
        options: [
          "Stop replying, close it, and tell a parent or guardian right away",
          "Share just your school name",
          "Keep it secret",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Never share personal info or photos online; always tell a trusted adult.",
      },
      {
        id: "b4-q3",
        safetyTopic: "saying_no",
        question: "If an older person threatens or scares you, what should you do?",
        options: [
          "Move away to a safe place with trusted adults and report it immediately",
          "Try to confront them alone",
          "Stay silent out of fear",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Never face danger alone—get to a safe adult immediately.",
      },
    ],
  },
  {
    id: "boy-5",
    order: 9,
    moduleId: "boys-mod-5",
    moduleTitle: "Module 5: Respect Makes Us Strong",
    learningPathScope: "boys",
    title: "Module 5: Respect Makes Us Strong",
    shortDescription:
      "Challenge harmful stereotypes, practice consent and empathy, and respect girls and boys equally.",
    moduleTag: "Module 5 • Respect Makes Us Strong",
    durationMinutes: 6,
    xpReward: 140,
    status: "locked",
    progressPercent: 0,
    illustrationType: "consent",
    offlineReady: true,
    learningObjectives: [
      "Challenge harmful stereotypes like 'boys must be tough by pushing others'.",
      "Practice consent by listening immediately when anyone says 'No' or 'Stop'.",
      "Treat girls and boys with equal empathy and respect.",
    ],
    slides: [
      {
        title: "1. Real strength is kindness, not pushing",
        body: "Some people say wrong things like 'Boys will be boys' or 'Tough boys never apologize.' Real strength means caring for others, sharing chores kindly, and never teasing or forcing anyone.",
        simpleBody: "True strength means being kind, sharing fairly, and never hurting anyone.",
        keyTakeaway: "Respect and gentleness make boys strong leaders and friends.",
      },
      {
        title: "2. Listening to 'No' and 'Stop' immediately",
        body: "Consent starts early! If a girl or boy says 'Stop!', 'Don't touch my bag,' or 'I don't want to play rough,' a strong, respectful boy stops right away—every single time.",
        simpleBody: "When someone says 'No' or 'Stop', a respectful boy stops right away.",
        keyTakeaway: "Listening to 'No' shows true respect and self-control.",
      },
      {
        title: "3. Respecting girls and boys equally",
        body: "Girls and boys belong in every game, classroom discussion, and leadership role. Standing up for fairness—without fighting—makes school and home better for everyone.",
        simpleBody: "Girls and boys deserve equal turns, kindness, and safety.",
        keyTakeaway: "Empathy and equality build safe communities.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Myth vs. Real Strength",
      prompt:
        "Someone says: 'Real boys don't listen when girls say stop—they just keep joking.' What is the truth?",
      choices: [
        {
          label: "False! Real strength means listening immediately when anyone says 'Stop'",
          feedback: "Spot on! Respecting everyone's boundaries is what makes someone truly strong.",
        },
        {
          label: "True — teasing is how boys show they are tough",
          feedback: "Hurting or ignoring boundaries is never strength—kindness and respect are real strength!",
        },
      ],
    },
    transcript:
      "Lumi says: Real strength isn't pushing or shouting. It is respecting girls and boys equally, listening right away to 'No', and leading with kindness.",
    quiz: [
      {
        id: "b5-q1",
        safetyTopic: "respect_protector",
        question: "How does a truly strong boy act when a classmate says 'Stop!'?",
        options: [
          "Stops right away and respects their boundary",
          "Keeps pushing as a joke",
          "Says 'boys will be boys'",
        ],
        optionPictures: ["respect", "stop", "hug"],
        correctIndex: 0,
        explanation: "Listening immediately to 'Stop' shows empathy and strength.",
      },
      {
        id: "b5-q2",
        safetyTopic: "respect_protector",
        question: "Which idea about boys is a harmful stereotype?",
        options: [
          "'Tough boys never ask for help or show kindness'",
          "'Boys and girls both deserve equal respect'",
          "'Kindness makes friendships stronger'",
        ],
        optionPictures: ["stop", "respect", "wave"],
        correctIndex: 0,
        explanation: "Boys are allowed to feel, care, ask for help, and show kindness.",
      },
      {
        id: "b5-q3",
        safetyTopic: "respect_protector",
        question: "Who should get fair turns in class and on the playground?",
        options: [
          "Both girls and boys equally",
          "Only the biggest kids",
          "Only boys",
        ],
        optionPictures: ["respect", "stop", "secret"],
        correctIndex: 0,
        explanation: "Equality means girls and boys share respect and opportunities.",
      },
    ],
  },
  {
    id: "boy-6",
    order: 10,
    moduleId: "boys-mod-6",
    moduleTitle: "Module 6: I Can Speak Up",
    learningPathScope: "boys",
    title: "Module 6: I Can Speak Up & Help Safely",
    shortDescription:
      "Identify trusted adults, report harmful behavior, help friends safely, and know abuse is never your fault.",
    moduleTag: "Module 6 • I Can Speak Up",
    durationMinutes: 6,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    learningObjectives: [
      "Name 5 trusted adults you can report harmful behavior to.",
      "Help a friend safely by getting a trusted adult—never fighting or confronting danger alone.",
      "Know deeply that abuse or mistreatment is NEVER the child's fault.",
    ],
    slides: [
      {
        title: "1. Knowing your 5 trusted adults",
        body: "Parents, grandparents, teachers, trusted aunts or uncles, and school counselors are safe helpers. Reporting harmful behavior is being a smart protector—never 'tattling'.",
        simpleBody: "Telling a safe adult about harm is brave—it is never tattling.",
        keyTakeaway: "Reporting unsafe behavior keeps you and your friends safe.",
      },
      {
        title: "2. Helping friends safely",
        body: "If you see a classmate being hurt or bullied, you do not have to fight anyone. Stand calmly beside your friend if safe, help them walk away, and bring a teacher or parent immediately.",
        simpleBody: "Help friends safely by walking with them to a teacher or parent.",
        keyTakeaway: "Safe helpers bring trusted adults instead of fighting.",
      },
      {
        title: "3. It is NEVER your fault",
        body: "If anyone ever hurts, scares, or tricks you or a friend, remember this forever: a child is NEVER to blame. Safe grown-ups are ready to listen, believe you, and help.",
        simpleBody: "If someone hurts or tricks you, it is NEVER your fault.",
        keyTakeaway: "Harm is never the child's fault—speaking up opens help.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Helping a Friend Safely",
      prompt:
        "You notice an older person cornering your friend near the school gate and your friend looks scared. What is the safest way to help?",
      choices: [
        {
          label: "Run straight to the nearest teacher, guard, or parent and bring adult help immediately",
          feedback: "Smart and brave! Getting a safe adult right away is the best protection.",
        },
        {
          label: "Try to fight the older person by yourself",
          feedback: "Never face danger alone—always run to a teacher, guard, or parent for immediate help.",
        },
      ],
    },
    transcript:
      "Lumi cheers: Remember, Module 6 hero—always report harm to your trusted adults, help friends safely by getting grown-up help, and never forget: mistreatment is never your fault!",
    quiz: [
      {
        id: "b6-q1",
        safetyTopic: "unsafe_secrets",
        question: "If someone tricks or hurts a child, whose fault is it?",
        options: [
          "Never the child's fault",
          "The child's fault for not fighting back",
          "The child's fault for being outside",
        ],
        optionPictures: ["shield", "stop", "secret"],
        correctIndex: 0,
        explanation: "Abuse or mistreatment is NEVER a child's fault.",
      },
      {
        id: "b6-q2",
        safetyTopic: "respect_protector",
        question: "What is the safest way to help a friend who is in danger?",
        options: [
          "Get a trusted teacher, parent, or safe adult right away",
          "Confront a dangerous older person alone",
          "Keep quiet",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Bringing a trusted adult protects both you and your friend safely.",
      },
      {
        id: "b6-q3",
        safetyTopic: "saying_no",
        question: "Is telling a teacher or parent about harmful behavior 'tattling'?",
        options: [
          "No — reporting harm is brave and keeps people safe",
          "Yes — stay silent",
          "Only on weekends",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Speaking up about harm protects safety and is never wrong.",
      },
    ],
  },
];

export function getLessonsForChildPath(path?: ChildLearningPath | null): LessonItem[] {
  if (path === "girls") {
    return [...SHARED_CHILD_LESSONS, ...GIRLS_PATH_LESSONS];
  }
  if (path === "boys") {
    return [...SHARED_CHILD_LESSONS, ...BOYS_PATH_LESSONS];
  }
  // Safe fallback for legacy profiles without a selected path yet:
  // keep all Shared Foundation lessons accessible without forcing a path assumption.
  return SHARED_CHILD_LESSONS;
}
