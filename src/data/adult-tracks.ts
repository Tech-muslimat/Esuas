import { LessonItem } from "@/types/dashboard";

const ADULT_DRAFT_REVIEW =
  "Draft — Pending Legal Review: Specific labor, campus senate, migration agency, and regional mediation directives require verification with qualified Ethiopian legal-aid professionals.";

export const ADULT_TRACK_LESSONS: LessonItem[] = [
  /* ------------------------------------------------------------------------ */
  /* TRACK 1: CAMPUS AND WORK (UNMARRIED ADULTS)                              */
  /* ------------------------------------------------------------------------ */
  {
    id: "adult-cw-1",
    order: 5,
    moduleId: "adult-mod-cw-1",
    moduleTitle: "Campus & Work Module 1: University, Workplace & Housing Safety",
    adultTrackScope: "campus-work",
    settingTag: "University & College",
    title: "1. University Harassment & Sex-for-Grades",
    shortDescription:
      "Recognize academic power abuse, quid-pro-quo grading coercion, and safe documentation and reporting steps on campus.",
    moduleTag: "Campus Safety",
    durationMinutes: 14,
    xpReward: 200,
    status: "current",
    progressPercent: 0,
    illustrationType: "rights",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Identify sex-for-grades and hostile campus environments as abuse of institutional authority.",
      "Apply safe evidence-preservation and campus gender-office reporting principles.",
    ],
    slides: [
      {
        title: "1. Scenario: Thesis grading behind closed doors",
        body: "At a regional public university, a final-year undergraduate's research advisor withholds her grade clearance and suggests 'sorting it out over dinner off-campus' instead of office hours. Fear of delayed graduation keeps many students silent.",
        simpleBody: "An advisor holds back a grade clearance and pressures a student into a private off-campus meeting.",
        keyTakeaway: "Trading grades or academic clearance for personal favors is coercion, not mentorship.",
      },
      {
        title: "2. Issue: Power asymmetry and academic retaliation",
        body: "Harassment in higher education includes unwanted sexual remarks, persistent calls, grade threats, and retaliation against students who decline. Responsibility always rests with the person misusing institutional authority.",
        simpleBody: "Unwanted advances or grade threats misuse academic power and blame never belongs on the student.",
        keyTakeaway: "Hostile campus pressure undermines equal right to education.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "Article 35 of the FDRE Constitution affirms equal access and dignity without oppression. Universities typically maintain gender directorates and disciplinary committees, though exact internal procedures vary by campus (Draft — Pending Legal Review).",
        simpleBody: "Constitutional equality protects dignity; verify your specific university gender-office procedures.",
        keyTakeaway: "Institutions carry a duty to maintain harassment-free campuses.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Safe Campus Documentation",
      prompt: "An instructor repeatedly sends late-night personal messages tied to your upcoming lab grade. Which action protects both safety and credibility?",
      choices: [
        {
          label: "Avoid isolated meetings, keep objective timestamps/screenshots safely backed up, and consult a trusted campus gender officer or dean",
          feedback: "Strong step. Preserving dated records and avoiding isolated settings supports safe formal action.",
        },
        {
          label: "Delete all messages immediately and attend a solo evening meeting to resolve it quickly",
          feedback: "Deleting records removes proof, and isolated off-hours meetings elevate personal safety risks.",
        },
      ],
    },
    transcript:
      "Selam: Academic pressure and sex-for-grades abuse institutional power. Keep dated records safely, stay out of isolated meetings, and consult trusted campus gender or legal-aid offices.",
    safeActionCard: {
      title: "Practical Campus Action Steps",
      steps: [
        "Request open-door daytime advising with a classmate nearby whenever interacting with someone acting inappropriately.",
        "Back up dated messages, emails, and exam submissions privately off your shared phone.",
        "Consult your university gender directorate, female faculty ally, or qualified legal-aid desk.",
      ],
      helpGuidance:
        "Draft — Pending Legal Review: Verify your campus Gender Office and nearest hospital One-Stop Center contacts.",
    },
    rememberTakeaway: "Grades belong to academic merit; document coercion safely and use official campus support channels.",
    quiz: [
      {
        id: "acw1-q1",
        question: "What makes 'sex-for-grades' harmful even if an instructor calls it a 'friendly arrangement'?",
        options: [
          "Unequal institutional power removes free consent and turns grading into coercion",
          "It improves academic fairness",
          "It is acceptable if done off-campus",
        ],
        correctIndex: 0,
        explanation: "Power over academic outcomes destroys genuine consent and constitutes harassment.",
      },
    ],
  },
  {
    id: "adult-cw-2",
    order: 6,
    moduleId: "adult-mod-cw-1",
    moduleTitle: "Campus & Work Module 1: University, Workplace & Housing Safety",
    adultTrackScope: "campus-work",
    settingTag: "Workplace & Rental Housing",
    title: "2. Workplace Harassment, Discrimination & Landlord Pressure",
    shortDescription:
      "Navigate supervisor harassment, hiring/promotion discrimination, and rental housing intimidation when living independently.",
    moduleTag: "Work & Housing",
    durationMinutes: 14,
    xpReward: 210,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Identify quid-pro-quo hiring/promotion harassment and hostile workplace behavior.",
      "Recognize coercive landlord pressure around keys, rent, or late-night visits.",
    ],
    slides: [
      {
        title: "1. Scenario: Probation renewal and rental compound boundaries",
        body: "Newly hired in a town office, Rahel faces a supervisor hinting her probation contract depends on weekend 'private dinners,' while at her rented room, the compound owner enters without knocking and demands personal favors when rent is two days late.",
        simpleBody: "A supervisor uses contract renewal as leverage, while a landlord disrespects rental privacy.",
        keyTakeaway: "Employment and housing do not grant anyone access to your body or personal privacy.",
      },
      {
        title: "2. Issue: Economic leverage in early careers",
        body: "First-time earners and renters living away from family can feel forced to tolerate harassment out of fear of losing salary or housing. Recognizing coercion early helps you plan safe exits and witnesses.",
        simpleBody: "Financial fear makes people silent, yet coercion by bosses or landlords is never legitimate.",
        keyTakeaway: "Naming economic coercion helps you protect housing and work dignity.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "FDRE Constitution Article 35 guarantees equal employment rights and protection from oppression. Specific Ethiopian Labor Proclamation grievance rules and regional tenancy remedies should be reviewed with qualified legal-aid offices (Draft — Pending Legal Review).",
        simpleBody: "Equal employment rights are constitutionally protected; confirm specific labor remedies with legal aid.",
        keyTakeaway: "Written contracts, receipts, and witness logs protect independent renters and workers.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Safety Planning for Independent Living",
      prompt: "What practical precautions (written rent receipts, door locks, emergency friend check-ins) strengthen your safety in a rented compound or new workplace?",
      reflectionPrompt: "Saved privately on your profile.",
    },
    transcript:
      "Selam: Neither supervisors nor landlords can trade contracts or shelter for unwanted advances. Keep written agreements, change locks where permitted, and document misconduct safely.",
    safeActionCard: {
      title: "Workplace & Housing Action Steps",
      steps: [
        "Insist on written work contracts and rent receipts; store photos of receipts securely.",
        "Use a reliable inner bolt lock on rented rooms and share your address with a trusted friend.",
        "Document harassment dates/witnesses and consult HR, labor bureaus, or legal-aid clinics.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "Jobs and housing carry clear boundaries—written records and trusted allies protect independence.",
    quiz: [
      {
        id: "acw2-q1",
        question: "If a landlord or supervisor hints that personal favors are needed to renew a room or job contract, what is that?",
        options: [
          "Abuse of economic leverage / harassment — document safely and seek trusted legal/HR advice",
          "Standard informal lease custom",
          "Something workers must accept during probation",
        ],
        correctIndex: 0,
        explanation: "Using housing or employment survival to coerce unwanted favors is harassment.",
      },
    ],
  },
  {
    id: "adult-cw-3",
    order: 7,
    moduleId: "adult-mod-cw-2",
    moduleTitle: "Campus & Work Module 2: Safe Migration, Domestic Work & Boundaries",
    adultTrackScope: "campus-work",
    settingTag: "Employment & Migration",
    title: "3. Unsafe Migration, Fake Job Offers & Domestic Work Exploitation",
    shortDescription:
      "Spot trafficking red flags in overseas job promises, broker fees, document confiscation, and domestic work exploitation.",
    moduleTag: "Migration & Labor Safety",
    durationMinutes: 15,
    xpReward: 220,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Identify red flags of unsafe labor migration and fake overseas job agencies.",
      "Protect identity documents, wages, and freedom of movement in domestic or service work.",
    ],
    slides: [
      {
        title: "1. Scenario: 'Zero-fee visa leaving next Tuesday'",
        body: "A broker on social media promises a high-salary hospitality job abroad within five days, urges Tigist not to verify the agency with the Ministry of Labor, and tells her to hand over her passport upon arrival so the employer 'keeps it safe.'",
        simpleBody: "An unlicensed broker rushes overseas travel, discourages official checks, and plans to hold the passport.",
        keyTakeaway: "Rushed travel + unverified brokers + passport confiscation are severe exploitation warning signs.",
      },
      {
        title: "2. Issue: Domestic work and isolation risks",
        body: "Whether working in a city household in Ethiopia or abroad, domestic and service workers face high abuse risks when employers lock doors, withhold wages or phones, or confiscate national IDs/passports.",
        simpleBody: "Withholding IDs, wages, phones, or freedom to leave are key signs of labor exploitation.",
        keyTakeaway: "Every worker retains the right to hold their own ID, phone access, and earned wages.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "Never surrender original identity papers to private brokers. Official overseas employment licensing rules, bilateral agreements, and labor-inspection contacts must be verified through official Ethiopian Ministry of Labor & Skills channels (Draft — Pending Legal Review).",
        simpleBody: "Verify any overseas job through official government labor offices and keep copies of your documents.",
        keyTakeaway: "Always verify agencies officially and keep family informed of exact addresses.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Spotting Exploitation Red Flags",
      prompt: "Which employment or migration offer signals serious exploitation risk?",
      choices: [
        {
          label: "Unlicensed broker discouraging official labor checks and planning to hold your passport/phone",
          feedback: "Correct. Document confiscation and isolation are core indicators of human trafficking and forced labor.",
        },
        {
          label: "Verified registered agency providing transparent written contracts you review with family",
          feedback: "Transparency, written terms, and official verification reduce risk.",
        },
      ],
    },
    transcript:
      "Selam: Protect your ID and freedom of movement. Verify every overseas or domestic job offer through official labor channels and leave emergency details with trusted family.",
    safeActionCard: {
      title: "Safe Migration & Domestic Work Checklist",
      steps: [
        "Never travel on tourist visas or informal promises for promised jobs.",
        "Keep copies of your national ID, passport, and employer/agency contact details with two trusted relatives.",
        "Verify licensed agencies through official Ethiopian Labor & Skills offices before paying fees or signing.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "Keep your IDs, verify agencies officially, and recognize passport/phone control as exploitation.",
    quiz: [
      {
        id: "acw3-q1",
        question: "Which action is a major red flag in a domestic work or overseas job offer?",
        options: [
          "The recruiter says you must hand over your passport and cannot contact family during probation",
          "The offer encourages reviewing a written contract with family first",
          "The agency registration number can be verified publicly",
        ],
        correctIndex: 0,
        explanation: "Withholding passports and isolating workers from family are trafficking warning signs.",
      },
    ],
  },
  {
    id: "adult-cw-4",
    order: 8,
    moduleId: "adult-mod-cw-2",
    moduleTitle: "Campus & Work Module 2: Safe Migration, Domestic Work & Boundaries",
    adultTrackScope: "campus-work",
    settingTag: "Relationships & Advocacy",
    title: "4. Rights, Documentation & Healthy Adult Boundaries",
    shortDescription:
      "Combine safe incident documentation, reporting pathways, and clear consent boundaries in dating and adult friendships.",
    moduleTag: "Consent & Reporting",
    durationMinutes: 14,
    xpReward: 220,
    status: "locked",
    progressPercent: 0,
    illustrationType: "consent",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Practice clear, reversible consent and financial/digital boundaries in unmarried adult relationships.",
      "Organize safe incident logs and medical/legal documentation timelines.",
    ],
    slides: [
      {
        title: "1. Scenario: Dating boundaries and shared social circles",
        body: "Dawit and Selam work near each other. When Dawit feels jealous, he demands Selam's phone passcode and threatens to share private screenshots at her office if she ends the relationship.",
        simpleBody: "A partner demands phone passcodes and threatens workplace embarrassment after a breakup.",
        keyTakeaway: "Threats, digital monitoring, and workplace blackmail are coercive control—never 'romance'.",
      },
      {
        title: "2. Issue: Healthy boundaries protect independence",
        body: "Healthy unmarried adult relationships respect career goals, separate finances, friendships, and the right to say 'no' or walk away safely at any stage.",
        simpleBody: "Healthy partners respect independent work, friendships, privacy, and breaking up safely.",
        keyTakeaway: "Mutual respect never requires surrendering privacy or passwords.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "If coercion or assault occurs, prompt medical evaluation (including public hospital One-Stop Centers where available) and preserving unedited communications helps support medical care and legal documentation (Draft — Pending Legal Review).",
        simpleBody: "Seek confidential medical care early and store threat records safely off shared devices.",
        keyTakeaway: "Your safety plan and consent guide every reporting choice.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Personal Boundary & Safety Plan",
      prompt: "List two non-negotiable digital or emotional boundaries you want upheld in adult friendships or dating relationships.",
      reflectionPrompt: "Saved privately on your profile.",
    },
    transcript:
      "Selam: Adult love and friendship respect autonomy, digital privacy, and career freedom. Preserve evidence safely and choose confidential support on your own terms.",
    safeActionCard: {
      title: "Documentation & Support Options",
      steps: [
        "Change passwords and enable 2FA from a trusted private device if an ex-partner knows your codes.",
        "Keep a quiet timeline (dates, screenshots, witnesses) in a private account.",
        "Consult a public hospital One-Stop Center social worker or legal-aid desk to review your options.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "Healthy relationships honor autonomy; safe documentation keeps choices in your hands.",
    quiz: [
      {
        id: "acw4-q1",
        question: "If a dating partner threatens to damage your reputation at work or university unless you stay, what should you recognize?",
        options: [
          "Coercive control / blackmail — prioritize safety planning, save threat evidence, and consult trusted support",
          "Proof of deep devotion",
          "A reason to hand over all account passwords",
        ],
        correctIndex: 0,
        explanation: "Blackmail and threats to career/reputation are forms of psychological and coercive abuse.",
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* TRACK 2: HOME AND FAMILY (MARRIED ADULTS & PARENTS)                      */
  /* ------------------------------------------------------------------------ */
  {
    id: "adult-hf-1",
    order: 5,
    moduleId: "adult-mod-hf-1",
    moduleTitle: "Home & Family Module 1: Marriage Equity & Domestic Safety",
    adultTrackScope: "home-family",
    settingTag: "Marriage & Household",
    title: "1. Healthy Communication, Equality & Boundaries in Marriage",
    shortDescription:
      "Build mutual voice in finances, caregiving, extended-family boundaries, and respectful conflict resolution.",
    moduleTag: "Marriage Equity",
    durationMinutes: 14,
    xpReward: 200,
    status: "current",
    progressPercent: 0,
    illustrationType: "consent",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Practice shared household budgeting, consent, and respectful boundary setting with extended family.",
      "Apply Article 35 & Revised Family Code equality principles to daily marriage life.",
    ],
    slides: [
      {
        title: "1. Scenario: Household income and respect during disagreements",
        body: "After ten years of marriage, Bekele earns cash from trade while Almaz manages family crops and home care. When disagreements come up over school fees, shouting and unilaterally locking money away leaves both partners resentful.",
        simpleBody: "Unfair money control and shouting harm trust even when spouses work hard for the household.",
        keyTakeaway: "Caregiving and paid labor both hold equal dignity in marriage.",
      },
      {
        title: "2. Issue: Partnership vs. dominance",
        body: "Cultural sayings that demand blind silence from one spouse undermine emotional safety and model fear for children. Mutual respect means listening calmly, respecting physical/intimate boundaries inside marriage, and making major decisions together.",
        simpleBody: "Respect, calm listening, and consent apply just as much inside marriage as before marriage.",
        keyTakeaway: "Marriage never removes personal dignity or bodily autonomy.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "FDRE Constitution Article 35 and the Revised Family Code affirm equal marital rights, joint administration of common marital property, and mutual respect between spouses.",
        simpleBody: "Ethiopian constitutional and family law protect equal dignity and shared marital property.",
        keyTakeaway: "Equality inside the home strengthens both spouses and children.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Household Partnership Reflection",
      prompt: "What is one practical habit (weekly calm check-in, transparent expense notebook, shared bedtime routine) that could build greater fairness in your home?",
      reflectionPrompt: "Saved privately on your profile.",
    },
    transcript:
      "Selam: Healthy marriage rests on partnership, transparent shared decisions, calm conflict resolution, and respect for both partners' boundaries.",
    safeActionCard: {
      title: "Building Equitable Homes",
      steps: [
        "Set aside calm, non-heated times to review household plans and children's schooling together.",
        "Commit to zero shouting, insults, or threats during disagreements.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "Equal dignity, transparent decisions, and bodily respect strengthen safe marriages.",
    quiz: [
      {
        id: "ahf1-q1",
        question: "Under Ethiopia's Revised Family Code and Article 35, how are spouses viewed regarding marital property and dignity?",
        options: [
          "With equal rights, shared voice, and protection from oppression",
          "One spouse holds total unilateral authority",
          "Unpaid caregiving holds zero legal recognition",
        ],
        correctIndex: 0,
        explanation: "Constitutional and family law protections affirm equality and shared administration.",
      },
    ],
  },
  {
    id: "adult-hf-2",
    order: 6,
    moduleId: "adult-mod-hf-1",
    moduleTitle: "Home & Family Module 1: Marriage Equity & Domestic Safety",
    adultTrackScope: "home-family",
    settingTag: "Domestic Safety",
    title: "2. Recognizing Domestic Violence & Coercive Control",
    shortDescription:
      "Identify escalating physical, emotional, sexual, and financial control—and plan safe, confidential steps.",
    moduleTag: "Domestic Violence",
    durationMinutes: 15,
    xpReward: 220,
    status: "locked",
    progressPercent: 0,
    illustrationType: "boundaries",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Distinguish occasional marital arguments from patterns of domestic violence and coercive control.",
      "Know Criminal Code Article 564 protects spouses/partners against domestic violence.",
    ],
    slides: [
      {
        title: "1. Scenario: Isolation behind closed compounds",
        body: "Hanna's spouse rarely yells in front of neighbors, yet at home he forbids her from visiting her mother, tracks every minute on her phone, withholds medical money, and pushes her when meals are late.",
        simpleBody: "Behind closed doors, a spouse uses isolation, phone tracking, money control, and pushing.",
        keyTakeaway: "Domestic violence includes isolation, fear, and economic control—not only severe bruises.",
      },
      {
        title: "2. Issue: The cycle of coercion and children's stress",
        body: "Coercive control often alternates between intimidation and apologies that blame stress or alcohol. Even when children are not struck directly, witnessing violence or fear deeply affects child well-being.",
        simpleBody: "Living in fear harms both partners and children, and apologies never justify violence.",
        keyTakeaway: "Safety planning puts human life and protection above keeping appearances.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "Criminal Code Article 564 explicitly penalizes violence against a marriage partner or person in an irregular union. Public hospital One-Stop Centers and legal-aid clinics offer confidential medical/legal pathways (verify exact regional offices locally).",
        simpleBody: "Criminal Code Article 564 penalizes domestic violence; medical and legal help exist.",
        keyTakeaway: "Abuse inside marriage is a crime—never a private matter survivors must endure.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Discreet Safety Planning",
      prompt: "When household phones are shared or checked by a controlling partner, what helps keep safety planning discreet?",
      choices: [
        {
          label: "Keep copies of important IDs with a trusted relative, plan a safe exit contact, and avoid confronting an angry partner",
          feedback: "Practical and protective. Quiet preparation with trusted allies reduces danger during crises.",
        },
        {
          label: "Leave safety notes openly on the shared phone home screen",
          feedback: "Shared device exposure can escalate danger if a controlling partner monitors the phone.",
        },
      ],
    },
    transcript:
      "Selam: Isolation, money withholding, and physical intimidation inside marriage are domestic violence under Criminal Code Article 564. Plan safety discreetly with trusted allies.",
    safeActionCard: {
      title: "Discreet Domestic Safety Steps",
      steps: [
        "Store copies of national IDs, marriage/birth certificates, and emergency cash safely with a trusted relative.",
        "Agree on a discreet code phrase with a neighbor or family member if you need urgent help.",
        "Seek confidential care at a public referral hospital One-Stop Center when safe.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "Domestic violence is a violation under Article 564; quiet safety planning saves lives.",
    quiz: [
      {
        id: "ahf2-q1",
        question: "Which statement accurately reflects domestic violence and Ethiopian Criminal Code Article 564?",
        options: [
          "Violence and coercion between partners are penalized by law and include physical, emotional, and economic harm",
          "Marriage places partner abuse outside legal protection",
          "Only strangers can commit violence",
        ],
        correctIndex: 0,
        explanation: "Article 564 explicitly addresses violence against a marriage or domestic partner.",
      },
    ],
  },
  {
    id: "adult-hf-3",
    order: 7,
    moduleId: "adult-mod-hf-2",
    moduleTitle: "Home & Family Module 2: Child Protection & Survivor-Safe Mediation",
    adultTrackScope: "home-family",
    settingTag: "Parenting & Prevention",
    title: "3. Protecting Children, Preventing Early Marriage & FGM",
    shortDescription:
      "Recognize grooming around children, uphold child safety rules at home, and prevent early marriage and FGM.",
    moduleTag: "Child Protection & HTPs",
    durationMinutes: 15,
    xpReward: 220,
    status: "locked",
    progressPercent: 0,
    illustrationType: "rights",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Teach non-secretive body safety and recognize adult grooming behaviors near children.",
      "Take firm family responsibility against early marriage and female genital mutilation (FGM).",
    ],
    slides: [
      {
        title: "1. Scenario: Standing firm against extended-family pressure",
        body: "During a holiday visit, an elder aunt suggests 'completing traditional cutting early' for 7-year-old Bethlehem and arranging an early engagement for her older sister before secondary school. Parents Tadesse and Meron unite to refuse both calmly.",
        simpleBody: "Parents stand united against relatives pressuring for FGM and early marriage.",
        keyTakeaway: "Protecting children sometimes means firmly declining harmful pressure from respected elders.",
      },
      {
        title: "2. Issue: Grooming prevention inside compounds",
        body: "Most harm to children comes from someone the family knows—not strangers. Normalize 'no forced hugs', never tease children who hesitate around visitors, and eliminate all adult-child secrecy games.",
        simpleBody: "Prevent grooming by rejecting forced affection and removing 'don't tell parents' secrecy.",
        keyTakeaway: "Open, calm parent-child communication is the strongest shield.",
      },
      {
        title: "3. Rights & responsibilities",
        body: "FDRE Constitution Articles 35–36 and the 2004 Criminal Code prohibit FGM, harmful traditional practices, and early marriage below age 18. Parents carry primary protective duty for children's health and education.",
        simpleBody: "FGM and early marriage are legally prohibited; parents protect children's schooling and health.",
        keyTakeaway: "Parents and communities together end harmful practices cleanly.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Protective Parenting Check",
      prompt: "Which household rule strengthens child protection most effectively?",
      choices: [
        {
          label: "Tell children clearly: 'No safe adult will ever ask you to hide a secret from Mom or Dad'",
          feedback: "Essential rule! Removing secrecy norms weakens grooming tactics immediately.",
        },
        {
          label: "Require children to hug or sit with every visitor even when visibly uncomfortable",
          feedback: "Forcing affection teaches children to ignore their own discomfort signals.",
        },
      ],
    },
    transcript:
      "Selam: Parents protect children best by rejecting FGM and early marriage firmly, honoring body autonomy, and eliminating unsafe secrecy.",
    safeActionCard: {
      title: "Family Protection Commitments",
      steps: [
        "Set clear rules with caregivers and relatives against hitting, FGM, or early marriage talk.",
        "Check school attendance and travel routes regularly with both daughters and sons.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "United parents stop FGM and early marriage and keep children safe through zero-secrecy trust.",
    quiz: [
      {
        id: "ahf3-q1",
        question: "Why should parents NEVER force a child to hug relatives when uncomfortable?",
        options: [
          "Respecting 'no' teaches children their body boundaries matter and safe adults honor them",
          "Because greetings are unimportant",
          "Only adults deserve boundaries",
        ],
        correctIndex: 0,
        explanation: "Modeling consent at home builds lifelong body-safety confidence.",
      },
    ],
  },
  {
    id: "adult-hf-4",
    order: 8,
    moduleId: "adult-mod-hf-2",
    moduleTitle: "Home & Family Module 2: Child Protection & Survivor-Safe Mediation",
    adultTrackScope: "home-family",
    settingTag: "Disclosure & Community Elders",
    title: "4. Responding to Child Disclosures & Survivor-Safe Mediation",
    shortDescription:
      "Respond calmly when a child discloses abuse, support survivors without blame, and practice survivor-safe customary/religious mediation.",
    moduleTag: "Disclosures & Mediation",
    durationMinutes: 16,
    xpReward: 240,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [
      "Respond calmly, reassuringly, and without blame when a child discloses harm.",
      "Ensure customary and religious leaders NEVER pressure survivors to stay in danger or drop abuse protection.",
    ],
    slides: [
      {
        title: "1. Scenario: Calm first words vs. elder reconciliation pressure",
        body: "When an 8-year-old whispers that an older neighbor broke a body rule, panic or anger can silence the child. Meanwhile, when an adult neighbor faces domestic abuse, well-meaning elders ask her 'to go home quietly and be patient.'",
        simpleBody: "Panic silences children, and pressuring survivors to endure abuse puts them in danger.",
        keyTakeaway: "Safety and belief come first—for both children and adult survivors.",
      },
      {
        title: "2. Issue: How to respond to a child's disclosure",
        body: "Do NOT interrogate, blame, or shout in front of the child. Say calmly: 'Thank you for telling me. I believe you. You did nothing wrong, and I will keep you safe.' Then separate the child from the suspected person and seek medical/protective help.",
        simpleBody: "Stay calm, believe the child, assure them they are not to blame, and secure immediate safety.",
        keyTakeaway: "Calm belief protects a child's healing and courage.",
      },
      {
        title: "3. Rights & responsibilities: Survivor-safe mediation",
        body: "Ethiopian communities value religious and customary leaders (shimagille/elders). Ethical mediation supports survivors' safety, calls perpetrators to account, and NEVER pressures survivors of sexual assault, child abuse, or physical violence to reconcile with danger or abandon medical/legal protection.",
        simpleBody: "Religious and customary leaders help most when they uphold safety and never pressure survivors into danger.",
        keyTakeaway: "Mediation must never shield violence or silence survivors.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Mediation Ethics Decision",
      prompt: "Community elders invite a survivor of ongoing physical domestic violence to sit with her abusive spouse and 'forgive quietly without visiting a clinic or police.' What is the ethical standard?",
      choices: [
        {
          label: "Reject unsafe pressure: elders must prioritize the survivor's physical safety, medical care, and free choice without coercing reconciliation",
          feedback: "Exact survivor-centered principle. Faith and tradition uphold justice and safety—never trapping anyone in violence.",
        },
        {
          label: "Advise her to drop medical care and return immediately to preserve quiet",
          feedback: "Coercing reconciliation in active violence risks severe injury or worse.",
        },
      ],
    },
    transcript:
      "Selam: When a child discloses harm, stay calm, believe them, and remove danger immediately. And in community or religious mediation, never pressure a survivor to endure violence.",
    safeActionCard: {
      title: "Immediate Steps for Child Disclosure or Survivor Care",
      steps: [
        "Reassure the child: 'I believe you, you are safe, and it is never your fault.'",
        "Keep the child physically separated from the accused adult and seek qualified medical care quickly.",
        "Engage only trusted religious/community leaders who support safety and legal protection rather than silencing harm.",
      ],
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: "Calm belief saves children; ethical community mediation protects survivors without pressure.",
    quiz: [
      {
        id: "ahf4-q1",
        question: "What are the best first words when a child discloses inappropriate touching or abuse?",
        options: [
          "'I believe you, it is not your fault, thank you for telling me, and I will help keep you safe'",
          "'Why didn't you run away earlier?'",
          "'Don't tell anyone so the family isn't embarrassed'",
        ],
        correctIndex: 0,
        explanation: "Calm belief and removing blame keep the child safe and willing to accept support.",
      },
      {
        id: "ahf4-q2",
        question: "How should religious or customary elders engage when violence or abuse has occurred?",
        options: [
          "Prioritize the survivor's safety and consent, refuse to excuse violence, and never pressure unsafe reconciliation",
          "Require the survivor to forgive silently and skip medical care",
          "Treat child abuse as a private family secret",
        ],
        correctIndex: 0,
        explanation: "Survivor-safe mediation upholds dignity and safety rather than shielding abuse.",
      },
    ],
  },
];
