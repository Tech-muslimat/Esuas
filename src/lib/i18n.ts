import { QuizQuestion, SupportedLanguage } from "@/types/dashboard";
import enMessages from "../../messages/en.json";
import omMessages from "../../messages/om.json";
import amMessages from "../../messages/am.json";

export interface LocalizedStrings {
  greetingPrefix: string;
  tagline: string;
  welcomeHeadline: string;
  continueLearning: string;
  meetCompanion: string;
  helpAndSupport: string;
  accessibilityLabel: string;
}

export const LANGUAGE_STRINGS: Record<SupportedLanguage, LocalizedStrings> = {
  English: {
    greetingPrefix: "Good morning",
    tagline: "Learn. Prevent. Connect.",
    welcomeHeadline: "Your journey toward knowledge and safety starts here.",
    continueLearning: "Continue Learning",
    meetCompanion: "Meet Your Learning Companion",
    helpAndSupport: "Help & Support",
    accessibilityLabel: "Accessibility Center",
  },
  Amharic: {
    greetingPrefix: "እንደምን አደሩ",
    tagline: "ይማሩ። ይከላከሉ። ይገናኙ።",
    welcomeHeadline: "የእውቀት እና የደህንነት ጉዞዎ እዚህ ይጀምራል።",
    continueLearning: "ትምህርቱን ይቀጥሉ",
    meetCompanion: "የትምህርት ጓደኛዎን ያግኙ",
    helpAndSupport: "እርዳታ እና ድጋፍ",
    accessibilityLabel: "የተደራሽነት ማዕከል",
  },
  "Afaan Oromoo": {
    greetingPrefix: "Akkam bultan",
    tagline: "Baradhaa. Ittisaa. Wal qunnamaa.",
    welcomeHeadline: "Imalli kee gara beekumsaa fi nageenyaatti asirraa jalqaba.",
    continueLearning: "Barnoota Itti Fufi",
    meetCompanion: "Hiriyaa Barnoota Kee Wal Bari",
    helpAndSupport: "Gargaarsaa fi Deeggarsa",
    accessibilityLabel: "Giddugala Dhaqqabummaa",
  },
  Tigrinya: {
    greetingPrefix: "ከመይ ሓዲርኩም",
    tagline: "ተማሃሩ። ተኸላኸሉ። ተራኸቡ።",
    welcomeHeadline: "ናይ ፍልጠትን ድሕነትን ጉዕዞኹም ኣብዚ ይጅምር።",
    continueLearning: "ትምህርቲ ቀጽሉ",
    meetCompanion: "መሓዛ ትምህርትኹም ርኸቡ",
    helpAndSupport: "ሓገዝን ደገፍን",
    accessibilityLabel: "ማእከል ተበጻሕነት",
  },
  Somali: {
    greetingPrefix: "Subax wanaagsan",
    tagline: "Baro. Ka hortag. Xiriir.",
    welcomeHeadline: "Safarkaaga aqoonta iyo badbaadadu wuxuu ka bilaabmaa halkan.",
    continueLearning: "Sii wad Barashada",
    meetCompanion: "La kulan Saaxiibkaaga Waxbarashada",
    helpAndSupport: "Caawimo iyo Taageero",
    accessibilityLabel: "Xarunta Helitaanka",
  },
};

export type FamilyClubMessages = typeof enMessages;

export function getFamilyClubMessages(language: SupportedLanguage): FamilyClubMessages {
  if (language === "Afaan Oromoo") return omMessages;
  if (language === "Amharic") return amMessages;
  return enMessages;
}

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  "English",
  "Amharic",
  "Afaan Oromoo",
  "Tigrinya",
  "Somali",
];

export type { QuizQuestion };
