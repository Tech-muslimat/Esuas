import { NextRequest, NextResponse } from "next/server";
import { getHasabConfig, synthesizeWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { SupportedLanguage } from "@/types/dashboard";

interface TtsRequestBody {
  text?: string;
  language?: SupportedLanguage;
  speakerName?: string;
}

function isValidLanguage(lang: unknown): lang is SupportedLanguage {
  return typeof lang === "string" && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TtsRequestBody;
    const text = body.text?.trim() ?? "";
    const language: SupportedLanguage = isValidLanguage(body.language)
      ? body.language
      : "English";

    if (!text) {
      return NextResponse.json({ error: "Text is required." }, { status: 400 });
    }

    const { configured } = getHasabConfig();
    if (!configured) {
      return NextResponse.json(
        { error: "HASAB_API_KEY is not configured.", fallback: true },
        { status: 503 }
      );
    }

    const { audioBuffer, contentType } = await synthesizeWithHasab(
      text,
      language,
      body.speakerName
    );

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "TTS synthesis failed.",
        fallback: true,
      },
      { status: 502 }
    );
  }
}
