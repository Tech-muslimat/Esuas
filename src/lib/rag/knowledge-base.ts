import { KnowledgeDocument } from "./types";

export const APPROVED_KNOWLEDGE_DOCS: KnowledgeDocument[] = [
  {
    id: "kb-child-autonomy",
    title: "Body Autonomy & Safe Touch Rules",
    sourceDoc: "Safe Steps Child Safety Curriculum • Module 1",
    ageScope: "child",
    keywords: ["body", "hug", "touch", "boss", "private", "swimsuit", "no", "voice"],
    content:
      "Your body belongs to you. Even with friends or family, you can choose a wave, fist-bump, or high-five instead of a hug. Private parts covered by a swimsuit should stay private, and you can say 'No!' in a strong voice and tell a safe grown-up right away.",
    simpleContent:
      "You are the boss of your body. You can choose a wave instead of a hug. Always tell a safe grown-up if someone makes you feel worried.",
    verifiedEducational: true,
  },
  {
    id: "kb-child-secrets",
    title: "Happy Surprises vs. Unsafe Secrets",
    sourceDoc: "Safe Steps Child Safety Curriculum • Module 1",
    ageScope: "child",
    keywords: ["secret", "surprise", "scared", "helper", "lost", "parent", "teacher", "adult"],
    content:
      "A happy surprise—like a birthday drawing—is fun and everyone finds out soon. An unsafe secret makes your tummy feel worried or comes with 'don't tell your parents.' Safe helpers like parents, grandparents, or teachers are never angry when you tell them an unsafe secret. If one helper is busy, keep telling another helper.",
    simpleContent:
      "Happy surprises make people smile soon. Scary secrets should NEVER be kept. Tell your parent or teacher right away.",
    verifiedEducational: true,
  },
  {
    id: "kb-teen-consent",
    title: "Enthusiastic Consent & Reversing Decisions",
    sourceDoc: "Safe Steps Youth Curriculum • Healthy Relationships",
    ageScope: "teen",
    keywords: ["consent", "boundary", "boundaries", "yes", "no", "change", "mind", "friendship"],
    content:
      "Consent is a clear, freely given, enthusiastic 'yes' without guilt, pressure, or fear. Silence or hesitation is not consent, and anyone can change their mind at any point. Respecting boundaries in friendships and relationships keeps everyone emotionally safe.",
    simpleContent:
      "Consent means a clear 'yes' with zero pressure. Anyone can say 'no' or change their mind anytime.",
    verifiedEducational: true,
  },
  {
    id: "kb-teen-cyber",
    title: "Digital Privacy, Passwords & Online Coercion",
    sourceDoc: "Safe Steps Youth Curriculum • Digital Safety",
    ageScope: "teen",
    keywords: ["password", "cyber", "online", "photo", "image", "chat", "secret", "privacy", "block", "harass"],
    content:
      "Healthy friendships never demand passwords, location sharing, or private photos. If someone pressures or threatens you online, pause, do not send more images or money, save screenshots safely if possible, block the account, and speak with a trusted adult or school counselor.",
    simpleContent:
      "Never share passwords or private photos. If someone pressures you online, stop replying, block them, and tell a trusted adult.",
    verifiedEducational: true,
  },
  {
    id: "kb-teen-bystander",
    title: "Safe Bystander Support (Distract, Delegate, Check In)",
    sourceDoc: "Safe Steps Youth Curriculum • Peer Pressure & Bystander Action",
    ageScope: "teen",
    keywords: ["friend", "classmate", "peer", "pressure", "bystander", "bullying", "mock", "help"],
    content:
      "When a peer faces harassment, choose a safe bystander action: Distract by changing the focus calmly, Delegate by alerting a trusted teacher or adult, or check in privately with the classmate afterward ('Are you okay? How can I support you?'). Never put yourself in physical danger.",
    simpleContent:
      "Help friends safely: get a trusted teacher, create a calm distraction, or check in privately afterward.",
    verifiedEducational: true,
  },
  {
    id: "kb-adult-constitution",
    title: "FDRE Constitution Article 35 & Revised Family Code",
    sourceDoc: "Safe Steps Adult Legal Literacy • Verified Summary",
    ageScope: "adult",
    keywords: ["35", "constitution", "law", "legal", "marriage", "18", "family", "property", "women", "rights", "ethiopia"],
    content:
      "Article 35 of the 1995 FDRE Constitution guarantees equal rights for women in marriage, property acquisition and inheritance, and employment, and requires the state to eliminate harmful laws and customs. Ethiopia's Revised Family Code (Proclamation No. 213/2000) mandates full consent and a minimum marriage age of 18. (Educational overview, not formal legal advice.)",
    simpleContent:
      "Ethiopian law (Constitution Art. 35 and Revised Family Code) protects equal rights and sets 18 as the minimum age for marriage.",
    verifiedEducational: true,
  },
  {
    id: "kb-adult-criminal",
    title: "Ethiopian Criminal Code Protections & Economic/Emotional GBV",
    sourceDoc: "Safe Steps Adult Prevention Curriculum • Forms of GBV",
    ageScope: "adult",
    keywords: ["economic", "emotion", "gbv", "violence", "criminal", "domestic", "fgm", "abduction", "coercion"],
    content:
      "Gender-based violence includes physical, sexual, psychological, and economic abuse (such as withholding wages or blocking employment). The 2004 Criminal Code of Ethiopia (Proclamation No. 414/2004) penalizes domestic violence between partners (Art. 564), sexual assault, abduction, and harmful traditional practices such as FGM.",
    simpleContent:
      "GBV includes physical, emotional, sexual, and money control. Ethiopian Criminal Law prohibits domestic violence and harmful practices.",
    verifiedEducational: true,
  },
  {
    id: "kb-adult-survivor-support",
    title: "Survivor-Centered First-Line Support & One-Stop Centers",
    sourceDoc: "Safe Steps Adult Support Guide • Survivor-Centered Practice",
    ageScope: "adult",
    keywords: ["survivor", "disclos", "support", "referral", "hospital", "one-stop", "listen", "confidential"],
    content:
      "A survivor-centered response prioritizes listening without blame, safeguarding strict confidentiality, respecting the survivor's own decisions, and offering verified local referral pathways—such as public referral hospital One-Stop Centers that integrate medical, psychosocial, and legal aid services.",
    simpleContent:
      "Listen calmly without blame, keep secrets private, respect their choices, and share verified hospital or support options.",
    verifiedEducational: true,
  },
  {
    id: "kb-general-boundaries",
    title: "Safe Steps Purpose & Non-Clinical Scope",
    sourceDoc: "Safe Steps Platform Safety Charter",
    ageScope: "all",
    keywords: ["safe steps", "platform", "emergency", "therapy", "counseling", "offline"],
    content:
      "Safe Steps is an educational platform—not a therapist, investigator, or emergency dispatch service. It never pressures learners to share personal experiences and keeps learning reflections private.",
    simpleContent:
      "Safe Steps helps you learn safely. For urgent real-world help, speak with a trusted adult or verified local support service.",
    verifiedEducational: true,
  },
];
