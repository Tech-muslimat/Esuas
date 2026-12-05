import { LocaleCode, QuizQuestion, SupportedLanguage } from "@/types/dashboard";
import enMessages from "../../messages/en.json";
import amMessages from "../../messages/am.json";
import omMessages from "../../messages/om.json";
import soMessages from "../../messages/so.json";

export type AppMessages = typeof enMessages;

export interface LocaleOption {
  code: LocaleCode;
  language: SupportedLanguage;
  nativeName: string;
  englishName: string;
  reviewStatus: "verified" | "needs_native_review";
}

export const DEFAULT_LOCALE: LocaleCode = "en";
export const LOCALE_STORAGE_KEY = "safesteps_locale_v1";

export const LOCALE_OPTIONS: LocaleOption[] = [
  {
    code: "en",
    language: "English",
    nativeName: "English",
    englishName: "English",
    reviewStatus: "verified",
  },
  {
    code: "am",
    language: "Amharic",
    nativeName: "አማርኛ",
    englishName: "Amharic",
    reviewStatus: "needs_native_review",
  },
  {
    code: "om",
    language: "Afaan Oromoo",
    nativeName: "Afaan Oromoo",
    englishName: "Afaan Oromoo",
    reviewStatus: "needs_native_review",
  },
  {
    code: "so",
    language: "Somali",
    nativeName: "Af-Soomaali",
    englishName: "Somali",
    reviewStatus: "needs_native_review",
  },
];

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = LOCALE_OPTIONS.map(
  (o) => o.language
);

export const SUPPORTED_LOCALES: LocaleCode[] = LOCALE_OPTIONS.map((o) => o.code);

const RAW_MESSAGES: Record<LocaleCode, unknown> = {
  en: enMessages,
  am: amMessages,
  om: omMessages,
  so: soMessages,
};

function mergeWithFallback<T extends Record<string, unknown>>(
  base: T,
  override: unknown
): T {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return base;
  }
  const overrideObj = override as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(base)) {
    const baseVal = base[key];
    const overrideVal = overrideObj[key];
    if (
      baseVal &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal)
    ) {
      result[key] = mergeWithFallback(
        baseVal as Record<string, unknown>,
        overrideVal
      );
    } else if (typeof overrideVal === "string" && overrideVal.trim().length > 0) {
      result[key] = overrideVal;
    } else {
      if (process.env.NODE_ENV === "development" && override !== base) {
        console.warn(`[i18n] Missing or empty translation key: "${key}"`);
      }
      result[key] = baseVal;
    }
  }
  return result as T;
}

export const MESSAGES_BY_LOCALE: Record<LocaleCode, AppMessages> = {
  en: enMessages,
  am: mergeWithFallback(enMessages as unknown as Record<string, unknown>, RAW_MESSAGES.am) as AppMessages,
  om: mergeWithFallback(enMessages as unknown as Record<string, unknown>, RAW_MESSAGES.om) as AppMessages,
  so: mergeWithFallback(enMessages as unknown as Record<string, unknown>, RAW_MESSAGES.so) as AppMessages,
};

export function getMessages(locale: LocaleCode): AppMessages {
  return MESSAGES_BY_LOCALE[locale] ?? enMessages;
}

export function languageToLocale(language?: string | null): LocaleCode {
  switch (language) {
    case "Amharic":
    case "am":
      return "am";
    case "Afaan Oromoo":
    case "om":
      return "om";
    case "Somali":
    case "so":
      return "so";
    default:
      return "en";
  }
}

export function localeToLanguage(locale?: string | null): SupportedLanguage {
  switch (locale) {
    case "am":
    case "Amharic":
      return "Amharic";
    case "om":
    case "Afaan Oromoo":
      return "Afaan Oromoo";
    case "so":
    case "Somali":
      return "Somali";
    default:
      return "English";
  }
}

export function normalizeSupportedLanguage(language?: string | null): SupportedLanguage {
  return localeToLanguage(languageToLocale(language));
}

export function detectBrowserLocale(): LocaleCode {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const candidates = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const raw of candidates) {
    const code = raw?.toLowerCase().split("-")[0];
    if (code === "am" || code === "om" || code === "so" || code === "en") {
      return code;
    }
  }
  return DEFAULT_LOCALE;
}

export function getLocaleOption(languageOrLocale: SupportedLanguage | LocaleCode): LocaleOption {
  const code = languageToLocale(languageOrLocale);
  return LOCALE_OPTIONS.find((o) => o.code === code) ?? LOCALE_OPTIONS[0];
}

export function getSpeechLangCode(language: SupportedLanguage): string {
  switch (language) {
    case "Amharic":
      return "am-ET";
    case "Afaan Oromoo":
      return "om-ET";
    case "Somali":
      return "so-SO";
    default:
      return "en-US";
  }
}

/* Backwards-compatible helpers used by existing components */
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
    greetingPrefix: enMessages.topnav.greetingPrefix,
    tagline: enMessages.sidebar.tagline,
    welcomeHeadline: "Your journey toward knowledge and safety starts here.",
    continueLearning: enMessages.dashboard.continueStory,
    meetCompanion: enMessages.dashboard.askCompanion,
    helpAndSupport: enMessages.sidebar.helpSupport,
    accessibilityLabel: enMessages.topnav.accessibilityCenter,
  },
  Amharic: {
    greetingPrefix: amMessages.topnav.greetingPrefix,
    tagline: amMessages.sidebar.tagline,
    welcomeHeadline: "የእውቀት እና የደህንነት ጉዞዎ እዚህ ይጀምራል።",
    continueLearning: amMessages.dashboard.continueStory,
    meetCompanion: amMessages.dashboard.askCompanion,
    helpAndSupport: amMessages.sidebar.helpSupport,
    accessibilityLabel: amMessages.topnav.accessibilityCenter,
  },
  "Afaan Oromoo": {
    greetingPrefix: omMessages.topnav.greetingPrefix,
    tagline: omMessages.sidebar.tagline,
    welcomeHeadline: "Imalli kee gara beekumsaa fi nageenyaatti asirraa jalqaba.",
    continueLearning: omMessages.dashboard.continueStory,
    meetCompanion: omMessages.dashboard.askCompanion,
    helpAndSupport: omMessages.sidebar.helpSupport,
    accessibilityLabel: omMessages.topnav.accessibilityCenter,
  },
  Somali: {
    greetingPrefix: soMessages.topnav.greetingPrefix,
    tagline: soMessages.sidebar.tagline,
    welcomeHeadline: "Safarkaaga aqoonta iyo badbaadadu wuxuu ka bilaabmaa halkan.",
    continueLearning: soMessages.dashboard.continueStory,
    meetCompanion: soMessages.dashboard.askCompanion,
    helpAndSupport: soMessages.sidebar.helpSupport,
    accessibilityLabel: soMessages.topnav.accessibilityCenter,
  },
};

export type FamilyClubMessages = AppMessages;

export function getFamilyClubMessages(language: SupportedLanguage): FamilyClubMessages {
  return getMessages(languageToLocale(language));
}

export type { QuizQuestion };
