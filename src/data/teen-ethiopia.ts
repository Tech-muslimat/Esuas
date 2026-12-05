import { EthiopianRegion, LessonItem } from "@/types/dashboard";

export const ETHIOPIAN_REGIONS: {
  id: EthiopianRegion;
  label: string;
  contextHint: string;
}[] = [
  {
    id: "Addis Ababa",
    label: "Addis Ababa",
    contextHint: "Urban secondary schools, transit corridors, and digital peer chats.",
  },
  {
    id: "Amhara",
    label: "Amhara",
    contextHint: "Woreda school pathways, market-day commutes, and community norms.",
  },
  {
    id: "Oromia",
    label: "Oromia",
    contextHint: "Regional high schools, rural-to-town walks, and family livelihoods.",
  },
  {
    id: "Afar",
    label: "Afar",
    contextHint: "Pastoralist mobility, distance to school, and trusted elder mediation.",
  },
  {
    id: "Somali",
    label: "Somali",
    contextHint: "Community solidarity, girls' secondary retention, and safe travel.",
  },
  {
    id: "Tigray",
    label: "Tigray",
    contextHint: "School recovery spaces, peer clubs, and safe community reporting.",
  },
];

const DRAFT_LEGAL_NOTICE =
  "Draft — Pending Legal Review: Local reporting offices, official helpline directories, and regional implementing directives must be verified before live deployment.";

function buildTeenRegions(
  urbanNames: string,
  amharaNote: string,
  oromiaNote: string,
  afarNote: string,
  somaliNote: string,
  tigrayNote: string
): LessonItem["regionalAdaptations"] {
  return {
    "Addis Ababa": {
      localNames: urbanNames,
      contextNote: "Set around city secondary schools, minibus stops, and group chats.",
    },
    Amhara: { localNames: "Eyerusalem, Birhanu, and Teacher Worku", contextNote: amharaNote },
    Oromia: { localNames: "Bontu, Chaltu, and Teacher Tolasaa", contextNote: oromiaNote },
    Afar: { localNames: "Halima, Mohammed, and School Mentor Ali", contextNote: afarNote },
    Somali: { localNames: "Fadumo, Abdi, and Counselor Hodan", contextNote: somaliNote },
    Tigray: { localNames: "Selamawit, Dawit, and Teacher Berhe", contextNote: tigrayNote },
  };
}

export const ETHIOPIAN_TEEN_LESSONS: LessonItem[] = [
  /* ------------------------------------------------------------------------ */
  /* MODULE A: EARLY MARRIAGE IN ETHIOPIA (6 LESSONS)                         */
  /* ------------------------------------------------------------------------ */
  {
    id: "teen-em-1",
    order: 6,
    moduleId: "teen-mod-early-marriage",
    moduleTitle: "Module A: Early Marriage in Ethiopia",
    settingTag: "Home & Community",
    title: "1. A Marriage Arranged Without Me",
    shortDescription:
      "Understand full, free consent under family protection principles when relatives plan a marriage without asking the teen.",
    moduleTag: "Early Marriage • Consent",
    durationMinutes: 9,
    xpReward: 140,
    status: "current",
    progressPercent: 0,
    illustrationType: "rights",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    regionalAdaptations: buildTeenRegions(
      "Meron & Teacher Tigist",
      "Market-day family discussions in rural kebeles near Bahir Dar.",
      "Grade 9 family visits near Jimma when relatives arrive unexpectedly.",
      "Extended clan discussions balanced with school retention support.",
      "Family elders discussing plans while teens seek school club allies.",
      "High school girl speaking with a female teacher after class."
    ),
    learningObjectives: [
      "Recognize that marriage without free and full consent violates basic rights.",
      "Identify safe ways to alert a trusted teacher or school club early.",
    ],
    slides: [
      {
        title: "1. Story: When family plans happen behind closed doors",
        body: "Fifteen-year-old Meron hears relatives in the compound talking about wedding preparations after the harvest—nobody asked her opinion or talked about her Grade 9 exams.",
        simpleBody: "Meron hears relatives planning a wedding for her without asking her.",
        keyTakeaway: "Silence or family tradition never replaces your free consent.",
      },
      {
        title: "2. Learn: Consent and legal age protections",
        body: "Under Ethiopia's Revised Family Code (Proclamation No. 213/2000), marriage requires free and full consent of both partners and sets 18 as the legal minimum age. Regional implementing offices and reporting pathways require verification in each woreda.",
        simpleBody: "The minimum legal marriage age is 18, and both partners must freely agree.",
        keyTakeaway: "No teenager under 18 can legally be forced into marriage.",
      },
      {
        title: "3. Explore: Early action keeps options open",
        body: "When an early marriage is still being discussed—before ceremonies or travel—trusted teachers, girls' club leaders, and supportive relatives often have time to speak safely with families.",
        simpleBody: "Tell a trusted teacher or girls' club mentor as early as possible.",
        keyTakeaway: "Speaking early gives trusted adults time to help safely.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Early Warning Decision",
      prompt:
        "Fictional scenario: Your aunt mentions that a neighbor's family wants to bring elders next week to discuss marrying your 15-year-old cousin. What is the safest first step?",
      choices: [
        {
          label: "Quietly talk with a trusted teacher, school girls' club advisor, or supportive relative right away",
          feedback: "Safe move. Alerting a trusted school or family ally early allows safe, confidential intervention.",
        },
        {
          label: "Wait until the ceremony morning and argue publicly alone",
          feedback: "Waiting until the last moment increases pressure and risk; early help from safe adults is safer.",
        },
      ],
    },
    transcript:
      "Kora: Marriage without your consent before age 18 is never fair or required. Reach out early to a trusted teacher, school counselor, or supportive relative.",
    safeActionCard: {
      title: "Safe Action & Trusted Help",
      steps: [
        "Confide early in a trusted female/male teacher, school counselor, or girls' club coordinator.",
        "Never confront hostile pressure alone; seek an adult ally who knows local school-retention support.",
      ],
      helpGuidance:
        "Draft — Pending Legal Review: Confirm your local Woreda Women & Children Affairs office or school child-protection focal teacher.",
    },
    rememberTakeaway: "Marriage requires free consent and adulthood (18+); reach trusted school allies early.",
    quiz: [
      {
        id: "tem1-q1",
        question: "What does the Revised Family Code say about marriage age and consent?",
        options: [
          "Relatives may decide for 15-year-olds if elders agree",
          "Minimum legal age is 18 and requires free, full consent",
          "Only school grades determine marriage eligibility",
        ],
        correctIndex: 1,
        explanation: "Ethiopian family law sets 18 as minimum marriage age and requires free consent.",
      },
      {
        id: "tem1-q2",
        question: "When is the safest time to tell a trusted teacher about an unwanted marriage plan?",
        options: [
          "As soon as you hear discussions starting",
          "Never say anything",
          "Only years later",
        ],
        correctIndex: 0,
        explanation: "Early alerts give school and family allies time to intervene safely.",
      },
    ],
  },
  {
    id: "teen-em-2",
    order: 7,
    moduleId: "teen-mod-early-marriage",
    moduleTitle: "Module A: Early Marriage in Ethiopia",
    settingTag: "Family & Health",
    title: "2. Why Families Do It, and What Really Happens",
    shortDescription:
      "Examine economic fear, social status myths, and the real health and school impact of early marriage without demonizing parents.",
    moduleTag: "Early Marriage • Drivers",
    durationMinutes: 9,
    xpReward: 140,
    status: "locked",
    progressPercent: 0,
    illustrationType: "peer",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    regionalAdaptations: buildTeenRegions(
      "Selam & Mother Aster",
      "Discussions linking respectability with early ceremonies in rural towns.",
      "Household financial stress after poor crop seasons.",
      "Protecting young teens' health during seasonal movement.",
      "Community respect vs. secondary school graduation.",
      "Peer dialogue on finishing high school before marriage."
    ),
    learningObjectives: [
      "Understand why families sometimes consider early marriage (poverty, fear, tradition).",
      "Recognize health, education, and autonomy consequences of early marriage.",
    ],
    slides: [
      {
        title: "1. Story: Fear disguised as protection",
        body: "Many parents worry about poverty, safety on long school walks, or community gossip and mistakenly believe marrying a daughter early keeps her safe or feeds the household.",
        simpleBody: "Parents often act out of worry about money or safety, even when it causes harm.",
        keyTakeaway: "Understanding family fears helps respectful allies respond wisely.",
      },
      {
        title: "2. Learn: What really happens to teens",
        body: "Early marriage frequently cuts off education, increases risks during early pregnancy because teenage bodies are still developing, and leaves adolescents dependent without income skills. Exact national statistics vary by region and survey year (Draft — Pending Legal Review).",
        simpleBody: "Early marriage cuts off school and puts teen health and independence at risk.",
        keyTakeaway: "Staying in school protects long-term health and family dignity.",
      },
      {
        title: "3. Explore: Better protections exist",
        body: "Keeping girls and boys in school, building safe school commutes, and connecting struggling families with community education support offer real safety without forcing childhood to end.",
        simpleBody: "School support and safe travel protect teens far better than early marriage.",
        keyTakeaway: "Education builds real security for both teens and families.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Community Dialogue Reflection",
      prompt: "If an elder says 'Early marriage protects a girl's future,' what calm point about school and health could a trusted adult share?",
      reflectionPrompt: "Saved privately on your teen profile only.",
    },
    transcript:
      "Kora: Even when families think early marriage brings protection, staying healthy and finishing school builds stronger futures.",
    safeActionCard: {
      title: "Support Pathway",
      steps: [
        "Talk with a school counselor or local health extension worker about health risks of early pregnancy.",
        "Ask a trusted adult about local school scholarship or material support programs.",
      ],
      helpGuidance:
        "Draft — Pending Legal Review: Consult verified health extension workers and school retention officers.",
    },
    quiz: [
      {
        id: "tem2-q1",
        question: "Why is early marriage harmful even if parents worry about safety or money?",
        options: [
          "It interrupts education and increases serious health risks for still-growing teens",
          "It automatically guarantees college admission",
          "It has no effect on schooling",
        ],
        correctIndex: 0,
        explanation: "Early marriage disrupts education, independence, and adolescent health.",
      },
    ],
  },
  {
    id: "teen-em-3",
    order: 8,
    moduleId: "teen-mod-early-marriage",
    moduleTitle: "Module A: Early Marriage in Ethiopia",
    settingTag: "School Walk & Community",
    title: "3. Abduction and Forced Marriage (Telefa)",
    shortDescription:
      "Recognize coercion around abduction/telefa, reject survivor-blaming myths, and prioritize safety and help.",
    moduleTag: "Early Marriage • Telefa",
    durationMinutes: 10,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    regionalAdaptations: buildTeenRegions(
      "Rahel & Community Helper",
      "Travel safety along wooded paths outside town.",
      "Understanding that 'accepting marriage after abduction' is never mandatory.",
      "Community solidarity against forced union.",
      "Safe group walking routines between villages.",
      "Supporting classmates who refuse forced coercion."
    ),
    learningObjectives: [
      "Identify telefa/abduction as a serious violation rather than valid marriage.",
      "Reject shame and community pressure to accept a forced marriage afterward.",
    ],
    slides: [
      {
        title: "1. Story: Standing with a classmate after a threat",
        body: "When an older man threatens abduction after school, friends remind Tigist that walking in trusted groups matters—and if anyone is ever harmed or taken, shame never belongs to the girl.",
        simpleBody: "Walk in safe groups, and remember harm is never the survivor's fault.",
        keyTakeaway: "Abduction is coercion, never an acceptable path to marriage.",
      },
      {
        title: "2. Learn: Law vs. harmful pressure",
        body: "Ethiopia's 2004 Criminal Code penalizes abduction for marriage, and later reforms closed loopholes that forced survivors to marry abductors (specific article citations: Draft — Pending Legal Review). Elders or bystanders should never pressure a survivor to 'settle' through marriage.",
        simpleBody: "Abduction is illegal, and no survivor has to marry an abductor.",
        keyTakeaway: "Justice and safety belong to the survivor—not forced reconciliation.",
      },
      {
        title: "3. Explore: Safety steps and peer solidarity",
        body: "Walk in pairs or groups along visible routes, share expected arrival times with family, and if someone is missing or threatened, alert trusted adults immediately.",
        simpleBody: "Travel in groups and alert trusted adults right away if anyone is threatened.",
        keyTakeaway: "Peers can organize safe walking circles and alert adults immediately.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Rejecting Survivor Blame",
      prompt: "Neighbors say 'Once a girl is taken, her family should just agree to the wedding to avoid talk.' What is true?",
      choices: [
        {
          label: "False — abduction is a crime, and no survivor should be pressured to marry an abductor",
          feedback: "Correct. Accountability belongs on the abductor, never forcing the survivor into marriage.",
        },
        {
          label: "True — marriage fixes the situation",
          feedback: "Wrong—forcing a survivor to marry her abductor compounds the harm and violates Ethiopian law.",
        },
      ],
    },
    transcript:
      "Kora: Telefa is never valid marriage. Never blame a survivor or stay silent when someone faces threats on the way to school.",
    safeActionCard: {
      title: "Urgent Safety Guidance",
      steps: [
        "Walk with trusted classmates and take well-lit, populated routes.",
        "If anyone is threatened or taken, alert parents, school administration, and verified local authorities immediately.",
      ],
      helpGuidance:
        "Draft — Pending Legal Review: Use verified local police Women & Child Protection desks and hospital One-Stop Centers.",
    },
    quiz: [
      {
        id: "tem3-q1",
        question: "If someone is abducted (telefa), should she feel forced to marry to protect reputation?",
        options: [
          "No — abduction is an illegal violation and the survivor is never to blame",
          "Yes — elders always require marriage",
          "Only if she missed school",
        ],
        correctIndex: 0,
        explanation: "Abduction is prohibited; survivors deserve safety, support, and freedom.",
      },
    ],
  },
  {
    id: "teen-em-4",
    order: 9,
    moduleId: "teen-mod-early-marriage",
    moduleTitle: "Module A: Early Marriage in Ethiopia",
    settingTag: "Household Economics",
    title: "4. Marriage Under Pressure: Dowry, Bride Price and Debt",
    shortDescription:
      "Spot how loans, gifts, bride price, and dowry expectations pressure teens into unwanted marriages.",
    moduleTag: "Early Marriage • Economic Pressure",
    durationMinutes: 9,
    xpReward: 140,
    status: "locked",
    progressPercent: 0,
    illustrationType: "rights",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Understand how debt, dowry, or bride price can be used as emotional leverage.",
      "Know that children and teens cannot be traded to settle family debts.",
    ],
    slides: [
      {
        title: "1. Story: 'They helped us during the drought'",
        body: "Hana's uncle paid for school uniforms and grain last year, then hinted Hana owes obedience by marrying his friend's son. Hana feels trapped by gratitude—until her school counselor explains gifts never buy a human life.",
        simpleBody: "Family gifts or loans can never buy a teenager's right to choose.",
        keyTakeaway: "Gratitude or debt never gives anyone ownership over your future.",
      },
      {
        title: "2. Learn: Recognizing economic leverage",
        body: "Gifts, cash, livestock, or unpaid family loans should never be treated as a contract forcing a teen into marriage. Free consent must remain unpressured.",
        simpleBody: "Gifts or money cannot replace free, unpressured consent.",
        keyTakeaway: "Human dignity cannot be bought or traded for debt.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Spotting Financial Pressure",
      prompt: "A relative says 'We paid your school fees, so now you must accept this marriage.' How should you view this?",
      choices: [
        {
          label: "Unfair economic pressure — gifts or fees do not cancel a teen's rights or consent",
          feedback: "Spot on. Support for schooling never buys control over a young person's life.",
        },
        {
          label: "A fair trade that every teen must accept",
          feedback: "No person can be traded for fees, gifts, or loans.",
        },
      ],
    },
    transcript:
      "Kora: Gifts, bride price, or loans never buy a teenager's consent. Ask a trusted mentor or relative for help if money is used to pressure you.",
    safeActionCard: {
      title: "Action When Pressured by Debt",
      steps: [
        "Tell a trusted teacher, school counselor, or supportive family member clearly about financial threats.",
        "Ask adults about legitimate school-fee aid or youth support programs rather than accepting forced marriage.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tem4-q1",
        question: "Can family debt or gifts legally force a teenager under 18 into marriage?",
        options: [
          "No — teens cannot be forced into marriage over money, gifts, or debt",
          "Yes — if written in a notebook",
          "Only during school holidays",
        ],
        correctIndex: 0,
        explanation: "Consent cannot be coerced by money, bride price, or debt.",
      },
    ],
  },
  {
    id: "teen-em-5",
    order: 10,
    moduleId: "teen-mod-early-marriage",
    moduleTitle: "Module A: Early Marriage in Ethiopia",
    settingTag: "Youth Solidarity",
    title: "5. What Girls and Boys Can Do",
    shortDescription:
      "Practical bystander, peer-support, and brother/ally steps teens can safely take together.",
    moduleTag: "Early Marriage • Allyship",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "peer",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Identify safe ways girls and boys can support classmates at risk.",
      "Avoid dangerous confrontations and connect directly with trusted school/community allies.",
    ],
    slides: [
      {
        title: "1. Story: Brothers and classmates speaking together",
        body: "When 16-year-old Abel hears relatives planning an early wedding for his younger sister Sara, he quietly partners with their trusted school director and grandmother to advocate for Sara finishing Grade 10.",
        simpleBody: "Abel works with his grandmother and school director to protect his sister's schooling.",
        keyTakeaway: "Boys and peers can be powerful, calm allies for education.",
      },
      {
        title: "2. Learn: Safe steps for teens",
        body: "Never put yourself in physical danger or run away without a safe destination. Listen to your friend without gossiping, involve a trusted teacher or girls' club advisor, and ask respectful adults to mediate safely.",
        simpleBody: "Keep friends' trust, involve trusted teachers early, and stay physically safe.",
        keyTakeaway: "Allies connect friends to safe adults—never gossip or escalate danger.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Private Ally Action Plan",
      prompt: "Who are two safe adults at your school or neighborhood you could contact if a classmate suddenly stops coming to class because of a planned marriage?",
      reflectionPrompt: "Saved privately on your teen profile only.",
    },
    transcript:
      "Kora: Both girls and boys help prevent early marriage by standing up respectfully in school clubs and alerting trusted adults early.",
    safeActionCard: {
      title: "Peer Ally Checklist",
      steps: [
        "Notice early warning signs like sudden absences without explanation.",
        "Speak confidentially with a trusted teacher or school club focal person—never spread rumors.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tem5-q1",
        question: "How can a teen boy safely support a sister or classmate facing early marriage pressure?",
        options: [
          "Speak quietly with a trusted teacher, grandparent, or school advisor to support her schooling",
          "Stay silent because it's 'not a boy's concern'",
          "Spread gossip in a group chat",
        ],
        correctIndex: 0,
        explanation: "Respectful allyship through trusted adults helps protect classmates safely.",
      },
    ],
  },
  {
    id: "teen-em-6",
    order: 11,
    moduleId: "teen-mod-early-marriage",
    moduleTitle: "Module A: Early Marriage in Ethiopia",
    settingTag: "Health & Continuing Education",
    title: "6. Already Married, or Already a Young Mother",
    shortDescription:
      "Zero judgment support for teens who are already married or parenting: health, safety, and returning to school.",
    moduleTag: "Early Marriage • Support & Return",
    durationMinutes: 10,
    xpReward: 160,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Reject stigma against teens who are married or young mothers.",
      "Know practical steps toward health care, safety from violence, and continuing education.",
    ],
    slides: [
      {
        title: "1. Story: Returning with dignity",
        body: "Seventeen-year-old Kalkidan gave birth last year and feared classmates would mock her if she returned for evening or re-entry classes. With a supportive health worker and principal, she learned she still belongs in school.",
        simpleBody: "Kalkidan receives health support and re-enters school without shame.",
        keyTakeaway: "You never lose your worth or right to learn because you are married or parenting.",
      },
      {
        title: "2. Learn: Health, autonomy, and violence protection",
        body: "Being married does NOT mean violence, humiliation, or denial of healthcare is acceptable. Young mothers and married teens deserve prenatal/postnatal health visits, supportive childcare help, and safe protection from abuse.",
        simpleBody: "Marriage never allows violence or blocking health care and learning.",
        keyTakeaway: "Dignity, health care, and protection from violence belong to every person.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Welcoming Young Mothers Back",
      prompt: "A 16-year-old friend who recently became a mother asks if she should bother attending school again. What message helps most?",
      choices: [
        {
          label: "Encourage her warmly that her education still matters and help her speak with a supportive teacher or health worker",
          feedback: "Encouraging, stigma-free peer support keeps doors open!",
        },
        {
          label: "Tell her school is over for young mothers",
          feedback: "Stigma pushes teens away from safety and futures they still deserve.",
        },
      ],
    },
    transcript:
      "Kora: If you are already married or parenting as a teen, your future is not over. You deserve health care, safety from harm, and a welcoming path back to learning.",
    safeActionCard: {
      title: "Support for Married Teens & Young Mothers",
      steps: [
        "Ask a local health post or clinic nurse about safe maternal and youth health support.",
        "Speak with a school principal or counselor about flexible/re-entry schooling options.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tem6-q1",
        question: "If a teenager is already married or a young mother, what remains true?",
        options: [
          "She still deserves healthcare, freedom from violence, and support to continue learning",
          "She loses the right to medical help",
          "Abuse inside marriage is private and cannot be helped",
        ],
        correctIndex: 0,
        explanation: "Every young person retains full human dignity, health access, and freedom from violence.",
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE B: PORNOGRAPHY AND MEDIA AT SCHOOL (ETHIOPIAN CONTEXT)            */
  /* ------------------------------------------------------------------------ */
  {
    id: "teen-media-1",
    order: 12,
    moduleId: "teen-mod-media",
    moduleTitle: "Module B: Media, Pornography & Digital Safety at School",
    settingTag: "School Phones & Shops",
    title: "1. Bluetooth, Memory Cards, Telegram, TikTok & Video Houses",
    shortDescription:
      "Navigate real Ethiopian peer sharing around schools, micro-SD cards, internet cafes, and social feeds without shame.",
    moduleTag: "Media & Digital Risks",
    durationMinutes: 9,
    xpReward: 150,
    status: "current",
    progressPercent: 0,
    illustrationType: "cyber",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Understand how unwanted explicit files spread via Bluetooth, memory cards, Telegram, TikTok, and local video houses.",
      "Set calm boundaries without curiosity turning into shame or risk.",
    ],
    slides: [
      {
        title: "1. Story: After school near the taxi rank",
        body: "At break time, classmates swap music on a memory card and open unmoderated Telegram channels; after school, older boys invite Dawit into a dim video house near the campus. Dawit notices he feels uncomfortable and wants an easy exit without looking foolish.",
        simpleBody: "Students sometimes encounter explicit clips via memory cards, Bluetooth, Telegram, or nearby video houses.",
        keyTakeaway: "Leaving an uncomfortable screen or video house is smart self-respect.",
      },
      {
        title: "2. Learn: Why explicit media distorts real relationships",
        body: "Commercial pornography is staged performance—not real consent, respect, or healthy care. Seeing unwanted clips accidentally does NOT make you 'bad' or broken, and you do not have to forward or keep watching.",
        simpleBody: "Seeing unwanted content does not make you bad—you can close it and move on calmly.",
        keyTakeaway: "Curiosity is normal, but unhealthy media does not teach respect.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Handling Shared Files Safely",
      prompt: "Someone sends an explicit video into a class Telegram group or offers a loaded SD card after school. What is the healthiest move?",
      choices: [
        {
          label: "Delete/ignore the file, adjust group-invite privacy settings, and walk away without forwarding it",
          feedback: "Great choice. Never forwarding keeps peers safe and protects your privacy.",
        },
        {
          label: "Forward it to three friends just to ask what it is",
          feedback: "Forwarding spreads harm and could expose minors to harmful or illegal material.",
        },
      ],
    },
    transcript:
      "Kora: Turn off automatic Bluetooth/Telegram downloads, skip unsafe video houses, and remember: seeing something unwanted never brings shame when you step away.",
    safeActionCard: {
      title: "Practical Digital Hygiene",
      steps: [
        "Turn off auto-downloads in Telegram/WhatsApp and leave Bluetooth hidden in public.",
        "If exposed to unsettling material or pressured at an internet cafe/video house, leave calmly and talk to a trusted adult or school nurse.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tmed1-q1",
        question: "What is true if you accidentally see pornography on a friend's phone or social feed?",
        options: [
          "You are not a bad person—you can close it calmly, refuse to forward it, and talk to a trusted adult if upset",
          "You must keep watching so friends think you are grown up",
          "You should forward it to classmates",
        ],
        correctIndex: 0,
        explanation: "Stepping away calmly without shame or forwarding protects everyone.",
      },
    ],
  },
  {
    id: "teen-media-2",
    order: 13,
    moduleId: "teen-mod-media",
    moduleTitle: "Module B: Media, Pornography & Digital Safety at School",
    settingTag: "Online & Cafes",
    title: "2. Grooming, Fake Jobs & Scholarship Traps",
    shortDescription:
      "Spot online grooming tactics, 'data bundle' gifts, and fake modeling, scholarship, or job promises targeting teens.",
    moduleTag: "Grooming & Traps",
    durationMinutes: 10,
    xpReward: 160,
    status: "locked",
    progressPercent: 0,
    illustrationType: "cyber",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Identify grooming steps: excessive flattery, phone credit/gifts, secrecy, and isolation.",
      "Verify scholarship or job opportunities only through official school channels.",
    ],
    slides: [
      {
        title: "1. Story: The 'scholarship mentor' on TikTok",
        body: "An account claiming to fund 'Addis & regional youth scholarships' offers Mekdes free mobile data and asks her to send private photos to 'verify eligibility' and keep their chat hidden from her parents.",
        simpleBody: "A stranger offers mobile data and scholarships while asking for private photos and secrecy.",
        keyTakeaway: "Legitimate scholarships NEVER ask for private photos or secrecy.",
      },
      {
        title: "2. Learn: How grooming works",
        body: "Adults or older strangers who groom teens often give small gifts (airtime, snacks, rides), act overly supportive, slowly ask personal/body questions, and insist 'Don't tell your family—they wouldn't understand.'",
        simpleBody: "Grooming mixes gifts, flattering attention, boundary testing, and strict secrecy.",
        keyTakeaway: "Secrecy + gifts + personal photo requests is always a major red flag.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Spot the Fake Offer",
      prompt: "An online recruiter promises an international scholarship or high-paying modeling job if you chat late at night and keep it secret from teachers. What is happening?",
      choices: [
        {
          label: "Classic grooming/scam trap — block immediately and verify offers with a parent or school director",
          feedback: "Yes! Real opportunities welcome parent and teacher involvement.",
        },
        {
          label: "A normal private interview",
          feedback: "Real jobs and scholarships for teens require parent/guardian transparency and official documentation.",
        },
      ],
    },
    transcript:
      "Kora: Gifts, mobile data, and fake scholarships tied to secrecy are grooming tactics. Real opportunities welcome trusted adults.",
    safeActionCard: {
      title: "If Someone Tests Your Boundaries Online",
      steps: [
        "Stop replying immediately and screenshot threats/account details safely without sharing photos onward.",
        "Show a trusted teacher, parent, or school counselor so they can help protect you.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tmed2-q1",
        question: "Which sign proves a scholarship or job message is unsafe?",
        options: [
          "It demands private photos, nighttime video calls, or hiding the chat from parents",
          "It is posted on your school's official bulletin board with teachers listed",
          "It asks parents to sign consent forms",
        ],
        correctIndex: 0,
        explanation: "Secrecy and requests for private media are grooming red flags.",
      },
    ],
  },
  {
    id: "teen-media-3",
    order: 14,
    moduleId: "teen-mod-media",
    moduleTitle: "Module B: Media, Pornography & Digital Safety at School",
    settingTag: "Social Media & Messaging",
    title: "3. Sexting, Non-Consensual Sharing & Sextortion",
    shortDescription:
      "Respond safely to image blackmail, protect peers from forwarded photos, and never pay ransom or send extra images.",
    moduleTag: "Sextortion & Privacy",
    durationMinutes: 10,
    xpReward: 170,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Understand that sharing anyone's private image without consent causes serious harm.",
      "Follow emergency steps if threatened with blackmail (sextortion).",
    ],
    slides: [
      {
        title: "1. Story: The pressure threat",
        body: "After trusting a peer, a student receives a threatening message: 'Send 1,000 birr or more pictures by tonight, or I post this to your whole school group.' Panic makes victims feel isolated—but paying NEVER stops blackmail.",
        simpleBody: "Blackmailers demand money or more pictures, but paying never stops them.",
        keyTakeaway: "Never pay, never send more photos, and get trusted adult help immediately.",
      },
      {
        title: "2. Learn: Refusing to share others' private photos",
        body: "Even if someone else sent a private image to a group, forwarding or laughing at it makes you part of the harm. Delete it, never screenshot for gossip, and support the targeted peer.",
        simpleBody: "Never forward private images of classmates—delete them and stop the harm.",
        keyTakeaway: "Sharing someone's private image without consent is always wrong.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Sextortion Response Plan",
      prompt: "A teen comes to you terrified because an account threatens to leak a private photo unless they send more pictures. What advice helps most?",
      choices: [
        {
          label: "Stop replying, do NOT send money or more images, save evidence safely, and bring a trusted adult right away",
          feedback: "Exact right response. Stopping contact and involving trusted adults breaks the blackmailer's hold.",
        },
        {
          label: "Send one more picture so they promise to delete the first one",
          feedback: "Blackmailers rarely delete images; sending more only gives them more leverage.",
        },
      ],
    },
    transcript:
      "Kora: If anyone threatens to share a private image, stop replying, never pay or send more photos, preserve evidence safely, and tell a trusted adult immediately.",
    safeActionCard: {
      title: "Sextortion Action Steps",
      steps: [
        "Pause all replies—do NOT send money, mobile airtime, or additional photos.",
        "Preserve screenshots of the threats safely and talk right away to a parent, school counselor, or trusted adult.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tmed3-q1",
        question: "If someone threatens to share your private photo unless you pay money, what should you do?",
        options: [
          "Stop replying, do not pay or send more images, save evidence safely, and tell a trusted adult",
          "Pay them quietly",
          "Hide from everyone at school forever",
        ],
        correctIndex: 0,
        explanation: "Never comply with extortion; seek trusted adult help right away.",
      },
    ],
  },
  {
    id: "teen-media-4",
    order: 15,
    moduleId: "teen-mod-media",
    moduleTitle: "Module B: Media, Pornography & Digital Safety at School",
    settingTag: "Health & Counseling",
    title: "4. Consent Myths vs. Real Respect & Seeking Help",
    shortDescription:
      "Replace harmful media myths about relationships with mutual respect, and practice asking trusted teachers or health workers for guidance.",
    moduleTag: "Consent Myths & Help",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Debunk harmful myths promoted by pornography (e.g., 'no means try harder').",
      "Practice speaking calmly with a trusted teacher, parent, or health worker without shame.",
    ],
    slides: [
      {
        title: "1. Learn: Real consent vs. media fiction",
        body: "Explicit videos often show pressure, ignored boundaries, and aggression without real consent. In real human relationships, 'No', hesitation, or discomfort ALWAYS means stop immediately.",
        simpleBody: "Media fiction ignores consent; in real life, 'No' or discomfort always means stop.",
        keyTakeaway: "Respect, empathy, and enthusiastic consent define healthy relationships.",
      },
      {
        title: "2. Explore: Speaking to a trusted adult without shame",
        body: "Whether you have health questions, saw confusing content, or feel worried about online pressure, a trusted school health worker, nurse, teacher, or parent is there to answer calmly—not shame you.",
        simpleBody: "Trusted teachers, parents, and clinic health workers answer questions without shaming you.",
        keyTakeaway: "Asking honest questions keeps you safe and informed.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Practicing a Help-Seeking Opener",
      prompt: "Write a simple sentence you could say to a school nurse or trusted teacher if you ever needed help with an uncomfortable online experience.",
      reflectionPrompt: "Example: 'Teacher, can I ask privately for help about something confusing on Telegram?'",
    },
    transcript:
      "Kora: Healthy relationships rest on respect, never media myths. Reaching out to a teacher, parent, or health worker takes real maturity.",
    safeActionCard: {
      title: "Confidential Help",
      steps: [
        "Ask a school nurse, youth-friendly clinic worker, or counselor calmly when you need accurate health or safety info.",
        "Avoid unverified social media rumors about consent or health.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tmed4-q1",
        question: "Who is a safe person to speak with if media or online pressure leaves you confused or worried?",
        options: [
          "A trusted teacher, parent, school counselor, or clinic health worker",
          "An anonymous stranger on Telegram",
          "Nobody — hide it out of shame",
        ],
        correctIndex: 0,
        explanation: "Trusted adults and qualified health workers provide accurate, respectful support.",
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE C: VIOLENCE AT SCHOOL & ON THE WAY TO SCHOOL (5 LESSONS)          */
  /* ------------------------------------------------------------------------ */
  {
    id: "teen-school-1",
    order: 16,
    moduleId: "teen-mod-school-violence",
    moduleTitle: "Module C: Violence at School & on the Way to School",
    settingTag: "Classroom & Grading",
    title: "1. Sex for Grades and Abuse of Power",
    shortDescription:
      "Recognize academic coercion by adults in authority, document safely, and report through trusted school channels.",
    moduleTag: "School Safety • Power Abuse",
    durationMinutes: 10,
    xpReward: 160,
    status: "current",
    progressPercent: 0,
    illustrationType: "rights",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Identify sex-for-grades or grade threats as severe abuse of authority.",
      "Know never to meet an abusive staff member alone in empty rooms.",
    ],
    slides: [
      {
        title: "1. Story: Pressure behind the office door",
        body: "After failing a midterm quiz, an older tutor hints he can 'fix Tigist's score' if she meets him alone after hours behind the storage building. Tigist remembers grades are earned by study—never favors.",
        simpleBody: "An instructor hints at trading grades for private favors—this is abuse of power.",
        keyTakeaway: "No teacher or staff member ever has the right to trade grades for personal favors.",
      },
      {
        title: "2. Learn: Abuse of authority is never the student's fault",
        body: "Students depend on teachers for marks and graduation, making grade blackmail deeply unfair. Responsibility rests 100% on the adult abusing authority.",
        simpleBody: "Abuse of authority is always the adult's fault—never the student's.",
        keyTakeaway: "Never go to isolated rooms alone when an adult acts inappropriately.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Safe Response to Grade Pressure",
      prompt: "An instructor messages a student asking to meet alone off-campus to 'discuss exam marks.' What is safest?",
      choices: [
        {
          label: "Refuse isolated meetings, save messages safely, and report with a trusted parent or female teacher/director",
          feedback: "Safe and strong! Keeping witnesses and involving trusted school/parent allies protects you.",
        },
        {
          label: "Go alone quickly so you don't upset the teacher",
          feedback: "Never put yourself alone in an isolated space with someone testing boundaries.",
        },
      ],
    },
    transcript:
      "Kora: Sex for grades is abuse of authority. Avoid isolated meetings, save messages safely, and speak up with trusted parents or school leadership.",
    safeActionCard: {
      title: "Power-Abuse Safety Steps",
      steps: [
        "Always insist on open doors or bringing a classmate/parent for academic discussions.",
        "Preserve messages/notes and report through a trusted teacher, school director, or parent.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tsch1-q1",
        question: "If a staff member threatens to lower grades unless you meet privately or accept unwanted favors, who is wrong?",
        options: [
          "The staff member abusing authority — report safely with trusted adults",
          "The student for studying hard",
          "Both equally",
        ],
        correctIndex: 0,
        explanation: "Power abuse is entirely the responsibility of the person holding authority.",
      },
    ],
  },
  {
    id: "teen-school-2",
    order: 17,
    moduleId: "teen-mod-school-violence",
    moduleTitle: "Module C: Violence at School & on the Way to School",
    settingTag: "School Commute",
    title: "2. The Long Walk to School",
    shortDescription:
      "Plan safer walking buddies, manage street harassment, and spot unsafe rides on long regional commutes.",
    moduleTag: "School Safety • Commute",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Organize group walking schedules with neighbors and classmates.",
      "Refuse unsolicited rides or favors from drivers near schools.",
    ],
    slides: [
      {
        title: "1. Story: Walking 45 minutes across the valley",
        body: "Students walking long distances before sunrise or after dusk often face street harassment or drivers offering 'free rides' in exchange for company. Organizing a morning walking group changes everything.",
        simpleBody: "Group walks and planned routes reduce risks on long commutes to school.",
        keyTakeaway: "Walking with peers and avoiding unplanned lifts keeps commutes safer.",
      },
      {
        title: "2. Learn: Community accountability on routes",
        body: "Known safe checkpoints—trusted shopkeepers, family relatives along the road, and school gate staff—give students reliable places to step into if followed or harassed.",
        simpleBody: "Identify safe shops or family stops along your walk where you can step inside anytime.",
        keyTakeaway: "Know your safe stops before walking long routes.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Safe Commute Planning",
      prompt: "A motorbike or minibus driver stops beside two students walking home and offers free rides every week while asking personal questions. Best choice?",
      choices: [
        {
          label: "Decline calmly, keep walking together on the main route, and inform parents and teachers",
          feedback: "Wise choice. Free favors from unfamiliar drivers often carry hidden expectations.",
        },
        {
          label: "Accept the ride alone to save 20 minutes",
          feedback: "Getting into an unfamiliar vehicle alone increases serious safety risks.",
        },
      ],
    },
    transcript:
      "Kora: Walk with classmates, plan safe checkpoints along the road, and decline unverified free rides.",
    safeActionCard: {
      title: "Commute Safety Checklist",
      steps: [
        "Coordinate morning and afternoon walking buddies with neighbors or school clubs.",
        "Alert parents/school committees if specific spots on the road feel unsafe so adults can patrol or adjust timing.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tsch2-q1",
        question: "What reduces risk on a long rural or urban walk to school?",
        options: [
          "Walking in groups on main paths and identifying safe adult checkpoints",
          "Accepting free lifts from strangers",
          "Walking alone after dark without telling anyone",
        ],
        correctIndex: 0,
        explanation: "Group travel and known adult checkpoints improve commute safety.",
      },
    ],
  },
  {
    id: "teen-school-3",
    order: 18,
    moduleId: "teen-mod-school-violence",
    moduleTitle: "Module C: Violence at School & on the Way to School",
    settingTag: "School Facilities & Dignity",
    title: "3. Periods, Toilets and Shame",
    shortDescription:
      "Address menstruation stigma, unsafe or unlocked school latrines, and girls missing school out of embarrassment.",
    moduleTag: "School Safety • Dignity",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Reject shame around menstruation—periods are normal health, never a reason for teasing.",
      "Advocate through school clubs for lockable, separate, private toilets and emergency pads.",
    ],
    slides: [
      {
        title: "1. Story: Missing four days every month",
        body: "Whenever her period starts, Selam stays home because the girls' school latrine has broken doors, no water, and boys loitering near the path. Missing days slowly drops her grades—even though menstruation is completely normal.",
        simpleBody: "Broken school toilets and teasing cause students to miss class unnecessarily.",
        keyTakeaway: "Clean, private, lockable toilets are a basic school safety and dignity need.",
      },
      {
        title: "2. Learn: Respect from boys and safe facilities",
        body: "Teasing girls about periods is a form of harassment that pushes students out of class. Both boys and girls can build respectful school spaces and ask principals/PTA committees for locks, water, and emergency pad access.",
        simpleBody: "Stop period teasing and speak up for safe, lockable school restrooms.",
        keyTakeaway: "No teen should miss education because of unsafe toilets or teasing.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Dignity at School",
      prompt: "What is one practical improvement students and PTAs could request to make school restrooms safer and more private for everyone?",
      reflectionPrompt: "Example: Working door locks, separated blocks, water access, and zero loitering rules.",
    },
    transcript:
      "Kora: Periods are healthy and normal. Unsafe, unlocked restrooms and teasing harm education—ask school leaders for safe, private facilities.",
    safeActionCard: {
      title: "School Dignity Support",
      steps: [
        "Visit the girls' club room, school nurse, or trusted female teacher for supplies rather than leaving school silently.",
        "Use a buddy system when walking to distant school latrines.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tsch3-q1",
        question: "Why is teasing classmates about periods or unsafe school latrines a serious school issue?",
        options: [
          "It violates dignity and drives students to miss days of education",
          "It helps students study harder",
          "It is harmless humor",
        ],
        correctIndex: 0,
        explanation: "Dignity, privacy, and respectful peers help keep every student in class.",
      },
    ],
  },
  {
    id: "teen-school-4",
    order: 19,
    moduleId: "teen-mod-school-violence",
    moduleTitle: "Module C: Violence at School & on the Way to School",
    settingTag: "School Discipline & Peers",
    title: "4. Corporal Punishment, Hazing and Bullying",
    shortDescription:
      "Understand why beating, humiliation, and Grade 9 'welcome hazing' are harmful and how to seek safe protection.",
    moduleTag: "School Safety • Non-Violence",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "peer",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Recognize that physical punishment and hazing harm safety and learning.",
      "Know positive ways for schools and older students to welcome younger peers.",
    ],
    slides: [
      {
        title: "1. Learn: Respectful discipline vs. physical harm",
        body: "FDRE Constitution Article 36 protects children from corporal punishment or cruel and inhumane treatment in schools and institutions (school-level enforcement policies: Draft — Pending Legal Review). Hitting or humiliating students creates fear rather than true learning.",
        simpleBody: "Article 36 protects youth from corporal punishment; fear never helps real learning.",
        keyTakeaway: "Violence inside schools—whether by adults or hazing peers—is unacceptable.",
      },
      {
        title: "2. Explore: Stopping hazing and senior bullying",
        body: "Older students demanding money, carrying bags by force, or intimidating new Grade 9 students is bullying, not 'tradition'. Stand together with respectful seniors and report persistent threats to trusted school staff.",
        simpleBody: "New-student hazing is bullying, not tradition—support peers and tell trusted staff.",
        keyTakeaway: "Older students can choose mentorship instead of hazing.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Breaking the Hazing Cycle",
      prompt: "Senior students tell your class 'Every newcomer must carry our bags and pay snack money for a month.' Best move?",
      choices: [
        {
          label: "Stay in groups with peers, refuse extortion calmly, and inform a trusted teacher or parent",
          feedback: "Right! Hazing thrives on isolation and silence—peers + trusted staff stop it.",
        },
        {
          label: "Accept it now and do the same to next year's Grade 9 students",
          feedback: "Repeating hazing continues bullying instead of building a safer school.",
        },
      ],
    },
    transcript:
      "Kora: Physical punishment and senior hazing hurt learning and safety. Choose mentorship over intimidation and speak to trusted staff.",
    safeActionCard: {
      title: "If Facing School Bullying or Harsh Punishment",
      steps: [
        "Avoid being alone in secluded schoolyards; stay near classes and teachers.",
        "Speak with parents and trusted school leadership when hazing or physical harm happens.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tsch4-q1",
        question: "What protects children and youth in Ethiopia from cruel or corporal punishment?",
        options: [
          "FDRE Constitution Article 36",
          "Senior student club traditions",
          "Exam scores",
        ],
        correctIndex: 0,
        explanation: "Constitution Article 36 explicitly protects children from corporal or degrading harm.",
      },
    ],
  },
  {
    id: "teen-school-5",
    order: 20,
    moduleId: "teen-mod-school-violence",
    moduleTitle: "Module C: Violence at School & on the Way to School",
    settingTag: "School Interruptions",
    title: "5. When School Is Unsafe or Closed",
    shortDescription:
      "Stay safe from increased early marriage, labor, and isolation risks during school closures or displacement.",
    moduleTag: "School Safety • Closures",
    durationMinutes: 9,
    xpReward: 160,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Identify heightened risks when schools close temporarily (early marriage, unsafe work, isolation).",
      "Keep learning routines and safe trusted-adult connections active during breaks.",
    ],
    slides: [
      {
        title: "1. Learn: Why closures increase vulnerability",
        body: "When schools close for long breaks, conflict, or economic shocks, teens lose daily safe spaces and trusted teachers—raising risks of early marriage proposals, unsafe labor migration, and street pressure.",
        simpleBody: "Long school closures remove daily protection and increase risks of early marriage or unsafe work.",
        keyTakeaway: "Keeping community learning circles and safe contacts helps bridge school closures.",
      },
      {
        title: "2. Explore: Staying connected safely",
        body: "Continue offline reading or radio/SMS learning circles with trusted peers, check in with safe relatives or youth mentors, and question any sudden offer for work in another city.",
        simpleBody: "Stay connected with safe mentors and question sudden out-of-town work offers.",
        keyTakeaway: "Safe routines and trusted mentors keep futures alive until classes reopen.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Continuity Plan",
      prompt: "If school paused for two months, who in your family or neighborhood could help you stay connected to books and safe activities?",
      reflectionPrompt: "Saved privately on your teen profile.",
    },
    transcript:
      "Kora: Even when school buildings close, your safety and education matter. Stay connected with trusted mentors and question unsafe sudden travel offers.",
    safeActionCard: {
      title: "During School Closures",
      steps: [
        "Stay in regular touch with trusted teachers, community mentors, or safe family adults.",
        "Verify any work or relocation claim with parents and trusted community elders before traveling.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tsch5-q1",
        question: "Why do school closures require extra attention to teen safety?",
        options: [
          "Teens lose daily teacher check-ins and face higher pressure for early marriage or unsafe work",
          "Risks disappear when buildings close",
          "Laws pause during closures",
        ],
        correctIndex: 0,
        explanation: "Staying connected to safe mentors and study groups helps reduce closure risks.",
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE D: BOYS IN ETHIOPIAN CONTEXT (3 LESSONS)                          */
  /* ------------------------------------------------------------------------ */
  {
    id: "teen-boys-1",
    order: 21,
    moduleId: "teen-mod-boys",
    moduleTitle: "Module D: Boys in Ethiopian Context",
    settingTag: "Peer & Social Pressure",
    title: "1. Toughness Myths: Fighting, Alcohol, Khat & Pressure",
    shortDescription:
      "Unpack harmful masculinity pressure around fighting, drinking, khat, and boasting—and build real emotional resilience.",
    moduleTag: "Boys • Healthy Masculinity",
    durationMinutes: 10,
    xpReward: 160,
    status: "current",
    progressPercent: 0,
    illustrationType: "peer",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    regionalAdaptations: buildTeenRegions(
      "Yonas & Coach Samuel",
      "Market-day peer pressure near town tea houses.",
      "Pressure around khat chewing spots after school.",
      "Redefining courage as protecting family dignity calmly.",
      "Standing apart from harmful peer challenges with humor.",
      "Youth sports club solidarity against substance pressure."
    ),
    learningObjectives: [
      "Identify harmful pressure telling boys to prove manhood through fighting, alcohol, khat, or conquest.",
      "Recognize emotional well-being and calm self-control as real strength.",
    ],
    slides: [
      {
        title: "1. Story: Outside the pool hall after class",
        body: "Older guys dare 15-year-old Yonas: 'Have a drink and chew khat with us—only kids go straight home to study!' Yonas knows alcohol and fighting mess up his football goals and clear judgment.",
        simpleBody: "Older youths tease Yonas to drink, chew khat, or fight to look tough.",
        keyTakeaway: "Saying no to risky dares takes more courage than giving in.",
      },
      {
        title: "2. Learn: Real strength protects mental and physical health",
        body: "Harmful expectations tell teen boys to hide stress, chase risky dares, or treat girls like trophies. Real strength means guarding your health, honoring consent, managing anger without fists, and staying focused on your goals.",
        simpleBody: "Real strength means caring for your mind, respecting others, and staying in control.",
        keyTakeaway: "Manhood is measured by integrity and care—not substances or aggression.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Cool Exit Strategy",
      prompt: "Friends mock you for refusing alcohol or khat after school. What calm response keeps your dignity and exits safely?",
      choices: [
        {
          label: "'Not for me today—I've got practice/study to handle,' and walk toward safe friends or home",
          feedback: "Solid exit! Calmly owning your decision without arguing keeps you safe.",
        },
        {
          label: "Give in once so nobody calls you weak",
          feedback: "Caving to risky dares gives peers control over your choices.",
        },
      ],
    },
    transcript:
      "Kora: True strength isn't proved with fists, alcohol, khat, or bragging. Guard your mind, own your goals, and choose friends who respect your boundaries.",
    safeActionCard: {
      title: "Handling Substance & Toughness Pressure",
      steps: [
        "Have a short, calm exit line ready and walk toward safe peers, coaches, or home.",
        "Talk openly with a coach, teacher, or family elder if stress or peer pressure feels heavy.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tboy1-q1",
        question: "Which statement challenges harmful masculinity myths?",
        options: [
          "True strength includes self-control, respecting consent, and caring for mental well-being",
          "Real boys prove toughness through fighting and drinking",
          "Asking for help shows weakness",
        ],
        correctIndex: 0,
        explanation: "Emotional intelligence, consent, and health reflect genuine strength.",
      },
    ],
  },
  {
    id: "teen-boys-2",
    order: 22,
    moduleId: "teen-mod-boys",
    moduleTitle: "Module D: Boys in Ethiopian Context",
    settingTag: "Personal Safety & Trust",
    title: "2. Recognizing Abuse by Older Boys or Adults & Speaking Up",
    shortDescription:
      "Break silence myths: teen boys can also experience abuse, bullying, or exploitation, and speaking up is never weakness.",
    moduleTag: "Boys • Help-Seeking",
    durationMinutes: 10,
    xpReward: 170,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Know that boys and young men also experience abuse, coercion, and sexual exploitation.",
      "Overcome shame and reach trusted adults, health workers, or counselors safely.",
    ],
    slides: [
      {
        title: "1. Learn: Boys deserve protection too",
        body: "Society often falsely suggests boys 'cannot be hurt' or must 'handle everything silently.' In reality, older boys, coaches, employers, or adults can abuse, threaten, or exploit teen boys—and harm is NEVER the survivor's fault.",
        simpleBody: "Boys can also experience abuse or pressure from older boys or adults—and it is never your fault.",
        keyTakeaway: "Silence protects abusers; speaking up protects you.",
      },
      {
        title: "2. Explore: Safe help without shame",
        body: "You do not have to share details with everyone—pick ONE trusted adult (a parent, school counselor, nurse, uncle, or coach) and start simply: 'Someone is making me feel unsafe and I need help.'",
        simpleBody: "Pick one trusted adult—a parent, nurse, counselor, or teacher—and speak up privately.",
        keyTakeaway: "Seeking support is one of the bravest steps a young man can take.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Trusted Adult Mapping",
      prompt: "Name one trusted adult (parent, uncle, teacher, coach, or health worker) you could speak with confidentially if you ever felt pressured or unsafe.",
      reflectionPrompt: "Saved privately on your teen profile only.",
    },
    transcript:
      "Kora: Abuse by older peers or adults happens to boys too—and it is never your fault. Speaking to one trusted adult breaks silence safely.",
    safeActionCard: {
      title: "Support for Teen Boys",
      steps: [
        "Remember: abuse or coercion is NEVER a sign of weakness or guilt on your part.",
        "Speak privately with a trusted adult, school counselor, or youth-friendly health worker.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tboy2-q1",
        question: "If an older boy or adult threatens, coerces, or hurts a teenage boy, what is true?",
        options: [
          "It is never the boy's fault, and telling a trusted adult or health worker is brave and right",
          "Boys should handle abuse silently alone",
          "Asking for help means failing as a young man",
        ],
        correctIndex: 0,
        explanation: "Every teen deserves protection, belief, and safe help regardless of gender.",
      },
    ],
  },
  {
    id: "teen-boys-3",
    order: 23,
    moduleId: "teen-mod-boys",
    moduleTitle: "Module D: Boys in Ethiopian Context",
    settingTag: "Community & Peer Action",
    title: "3. Refusing Pressure to Harm, Bully, or Abduct",
    shortDescription:
      "Recognize and refuse group pressure to participate in bullying, street harassment, or assisting forced abduction.",
    moduleTag: "Boys • Accountability",
    durationMinutes: 10,
    xpReward: 170,
    status: "locked",
    progressPercent: 0,
    illustrationType: "consent",
    offlineReady: true,
    verificationNote: DRAFT_LEGAL_NOTICE,
    learningObjectives: [
      "Refuse peer or older-group recruitment into bullying, harassment, or abduction.",
      "Alert trusted elders, teachers, or parents safely when someone is in danger.",
    ],
    slides: [
      {
        title: "1. Story: 'Just stand by the corner and keep watch'",
        body: "An older acquaintance asks 17-year-old Birhanu to help corner a girl walking home 'just for a joke or marriage pressure.' Birhanu realizes assisting harm makes him part of violence—so he refuses, steps back, and alerts a trusted teacher immediately.",
        simpleBody: "Older peers ask Birhanu to help harass or block someone—Birhanu refuses and alerts a trusted adult.",
        keyTakeaway: "Participating in or hiding abduction and bullying harms lives—refuse and alert safe adults.",
      },
      {
        title: "2. Learn: Loyalty never means harming others",
        body: "True friendship never asks you to intimidate classmates, block someone's path, mock girls, or help with telefa. Stepping away and alerting a trusted adult prevents harm without fighting.",
        simpleBody: "Real friends never ask you to bully, harass, or help abduct anyone.",
        keyTakeaway: "Choose integrity and alert safe adults early.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Refusing Harmful Group Pressure",
      prompt: "A group of older teens asks you to block the hallway while they intimidate a younger student. What should you do?",
      choices: [
        {
          label: "Refuse to take part, leave the spot immediately, and alert a nearby teacher or guard",
          feedback: "Brave and ethical! Refusing and getting adult help protects the targeted student.",
        },
        {
          label: "Stand watch so you don't look disloyal",
          feedback: "Keeping watch assists bullying and places you in harmful legal and moral risk.",
        },
      ],
    },
    transcript:
      "Kora: True loyalty never asks you to bully, harass, or help harm someone. Refuse firmly and bring trusted adult help.",
    safeActionCard: {
      title: "When Pressured to Harm Someone",
      steps: [
        "Walk away immediately—never act as lookout or helper for bullying or abduction.",
        "Alert a trusted teacher, parent, or security/community elder right away if someone is at risk.",
      ],
      helpGuidance: DRAFT_LEGAL_NOTICE,
    },
    quiz: [
      {
        id: "tboy3-q1",
        question: "What should a teen boy do if peers ask him to help bully or corner someone?",
        options: [
          "Refuse to participate, leave safely, and alert a trusted teacher or adult",
          "Help once to keep friendships",
          "Laugh along without stepping in",
        ],
        correctIndex: 0,
        explanation: "Refusing to assist harm and alerting a trusted adult protects safety.",
      },
    ],
  },
];
