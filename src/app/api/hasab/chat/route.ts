import { NextRequest, NextResponse } from "next/server";
import { getHasabConfig, translateWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { ragEngine } from "@/lib/rag/retriever";
import { containsPotentialIdentifyingInfo } from "@/stores/safesteps-helpers";
import { AgeGroup, SupportedLanguage } from "@/types/dashboard";

interface ChatRequestBody {
  query?: string;
  ageGroup?: AgeGroup;
  language?: SupportedLanguage;
  lessonTitle?: string;
  simpleLanguageMode?: boolean;
  isOnline?: boolean;
}

function isValidLanguage(lang: unknown): lang is SupportedLanguage {
  return typeof lang === "string" && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
}

function isValidAgeGroup(age: unknown): age is AgeGroup {
  return age === "child" || age === "teen" || age === "adult";
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const query = body.query?.trim() ?? "";
    const ageGroup: AgeGroup = isValidAgeGroup(body.ageGroup) ? body.ageGroup : "child";
    const language: SupportedLanguage = isValidLanguage(body.language)
      ? body.language
      : "English";
    const lessonTitle = body.lessonTitle?.trim() || undefined;
    const simpleLanguageMode = Boolean(body.simpleLanguageMode);
    const isOnline = body.isOnline !== false;

    if (!query) {
      return NextResponse.json({ error: "Query is required." }, { status: 400 });
    }

    const { configured } = getHasabConfig();

    // Never forward phone numbers, emails, or @handles to an external API
    const piiWarning = containsPotentialIdentifyingInfo(query);
    if (piiWarning) {
      const safeReminder =
        "To keep you private and safe, please do not share phone numbers, email addresses, or usernames here. Try asking your safety question without personal details!";
      let localizedReminder = safeReminder;
      if (isOnline && configured && language !== "English") {
        try {
          const translated = await translateWithHasab(safeReminder, "English", language);
          localizedReminder = translated.translatedText;
        } catch {
          // Keep English reminder if translation fails
        }
      }
      return NextResponse.json({
        answerText: localizedReminder,
        englishAnswerText: safeReminder,
        sources: [],
        unavailableNotice: true,
        modeLabel:
          isOnline && configured && language !== "English"
            ? "Hasab AI Multilingual"
            : isOnline
            ? "Simulated Online Preview"
            : "Simulated Offline RAG",
        translatedByHasab: isOnline && configured && language !== "English",
      });
    }

    // Offline or unconfigured: use local verified RAG directly
    if (!isOnline || !configured) {
      const localResult = ragEngine.generateResponse({
        query,
        ageGroup,
        language,
        lessonTitle,
        simpleLanguageMode,
        isOnline,
      });
      return NextResponse.json({
        ...localResult,
        translatedByHasab: false,
        fallbackReason: !isOnline ? "offline" : "unconfigured",
      });
    }

    // Online + Hasab configured:
    // 1. Translate user query to English for grounded curriculum retrieval
    let englishQuery = query;
    if (language !== "English") {
      try {
        const translatedQuery = await translateWithHasab(query, language, "English");
        englishQuery = translatedQuery.translatedText;
      } catch {
        // If query translation fails, still attempt local keyword match & fallback
        const localFallback = ragEngine.generateResponse({
          query,
          ageGroup,
          language,
          lessonTitle,
          simpleLanguageMode,
          isOnline,
        });
        return NextResponse.json({
          ...localFallback,
          translatedByHasab: false,
          fallbackReason: "translate_query_error",
        });
      }
    }

    // 2. Retrieve verified, age-appropriate curriculum answer in English
    const ragResult = ragEngine.generateResponse({
      query: englishQuery,
      ageGroup,
      language: "English",
      lessonTitle,
      simpleLanguageMode,
      isOnline: true,
    });

    // 3. Translate verified answer back into target language
    if (language !== "English") {
      try {
        const translatedAnswer = await translateWithHasab(
          ragResult.answerText,
          "English",
          language
        );
        return NextResponse.json({
          answerText: translatedAnswer.translatedText,
          englishAnswerText: ragResult.answerText,
          sources: ragResult.sources,
          unavailableNotice: ragResult.unavailableNotice,
          modeLabel: "Hasab AI Multilingual",
          translatedByHasab: true,
        });
      } catch {
        const localFallback = ragEngine.generateResponse({
          query: englishQuery,
          ageGroup,
          language,
          lessonTitle,
          simpleLanguageMode,
          isOnline: true,
        });
        return NextResponse.json({
          ...localFallback,
          translatedByHasab: false,
          fallbackReason: "translate_answer_error",
        });
      }
    }

    return NextResponse.json({
      answerText: ragResult.answerText,
      englishAnswerText: ragResult.answerText,
      sources: ragResult.sources,
      unavailableNotice: ragResult.unavailableNotice,
      modeLabel: "Hasab AI Multilingual",
      translatedByHasab: false,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to process tutor message.",
      },
      { status: 500 }
    );
  }
}
