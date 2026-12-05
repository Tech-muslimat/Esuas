import { NextRequest, NextResponse } from "next/server";
import { getHasabConfig, transcribeWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { SupportedLanguage } from "@/types/dashboard";

function isValidLanguage(lang: unknown): lang is SupportedLanguage {
  return typeof lang === "string" && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
}

export async function POST(req: NextRequest) {
  try {
    const { configured } = getHasabConfig();
    if (!configured) {
      return NextResponse.json(
        { error: "HASAB_API_KEY is not configured." },
        { status: 503 }
      );
    }

    const formData = await req.formData();
    const audio = formData.get("audio");
    const rawLang = formData.get("language");
    const language: SupportedLanguage = isValidLanguage(rawLang) ? rawLang : "English";

    if (!(audio instanceof Blob) || audio.size === 0) {
      return NextResponse.json(
        { error: "Recorded audio file is required." },
        { status: 400 }
      );
    }

    const fileName =
      audio instanceof File && audio.name ? audio.name : "voice-query.wav";
    const transcript = await transcribeWithHasab(audio, fileName, language);

    return NextResponse.json({
      text: transcript,
      language,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Speech recognition failed." },
      { status: 502 }
    );
  }
}
