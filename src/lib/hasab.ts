import { SupportedLanguage } from "@/types/dashboard";

export interface HasabLanguageCodes {
  /** ISO 639-3 code used by Hasab Translate & STT (`/translate`, `/upload-audio`) */
  iso3: string;
  /** ISO 639-1 code used by Hasab TTS (`/tts/synthesize`) and browser BCP-47 fallback */
  iso2: string;
  /** BCP-47 tag for Web Speech fallback */
  bcp47: string;
}

export const HASAB_LANGUAGE_MAP: Record<SupportedLanguage, HasabLanguageCodes> = {
  English: { iso3: "eng", iso2: "en", bcp47: "en-US" },
  Amharic: { iso3: "amh", iso2: "am", bcp47: "am-ET" },
  "Afaan Oromoo": { iso3: "orm", iso2: "om", bcp47: "om-ET" },
  Tigrinya: { iso3: "tir", iso2: "ti", bcp47: "ti-ET" },
  Somali: { iso3: "som", iso2: "so", bcp47: "so-SO" },
};

const DEFAULT_BASE_URL = "https://api.hasab.ai/api/v1";
const DEFAULT_SPEAKER = "Selam";
const MAX_CACHE_ENTRIES = 250;

const translationCache = new Map<string, string>();

export function getHasabConfig() {
  const apiKey = process.env.HASAB_API_KEY?.trim() ?? "";
  const baseUrl = (process.env.HASAB_API_BASE_URL?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, "");
  const speakerName = process.env.HASAB_SPEAKER_NAME?.trim() || DEFAULT_SPEAKER;
  return {
    configured: apiKey.length > 0,
    apiKey,
    baseUrl,
    speakerName,
  };
}

function getCacheKey(text: string, sourceIso3: string, targetIso3: string): string {
  return `${sourceIso3}:${targetIso3}:${text}`;
}

function setBoundedCache(key: string, value: string) {
  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = translationCache.keys().next().value;
    if (oldestKey !== undefined) {
      translationCache.delete(oldestKey);
    }
  }
  translationCache.set(key, value);
}

/**
 * Extracts translated text from Hasab AI response shapes defensively.
 * Documented shape: `{ data: { translation: { translated_text: "..." } } }`
 */
function extractTranslatedText(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;

  const data = obj.data as Record<string, unknown> | undefined;
  const translation = data?.translation as Record<string, unknown> | undefined;
  if (typeof translation?.translated_text === "string" && translation.translated_text.trim()) {
    return translation.translated_text.trim();
  }
  if (typeof data?.translated_text === "string" && data.translated_text.trim()) {
    return data.translated_text.trim();
  }
  if (typeof obj.translated_text === "string" && obj.translated_text.trim()) {
    return obj.translated_text.trim();
  }
  if (typeof obj.translation === "string" && obj.translation.trim()) {
    return obj.translation.trim();
  }
  if (typeof obj.text === "string" && obj.text.trim()) {
    return obj.text.trim();
  }
  return null;
}

/**
 * Extracts transcription text from Hasab AI STT (`/upload-audio`) responses.
 */
function extractTranscriptionText(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;
  const data = obj.data as Record<string, unknown> | undefined;

  const candidates = [
    data?.transcription,
    data?.transcript,
    data?.text,
    obj.transcription,
    obj.transcript,
    obj.text,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate.trim();
    }
    if (candidate && typeof candidate === "object") {
      const nested = (candidate as Record<string, unknown>).text;
      if (typeof nested === "string" && nested.trim()) {
        return nested.trim();
      }
    }
  }
  return null;
}

export async function translateWithHasab(
  text: string,
  sourceLanguage: SupportedLanguage,
  targetLanguage: SupportedLanguage
): Promise<{ translatedText: string; cached: boolean }> {
  const trimmed = text.trim();
  if (!trimmed || sourceLanguage === targetLanguage) {
    return { translatedText: trimmed, cached: false };
  }

  const { configured, apiKey, baseUrl } = getHasabConfig();
  if (!configured) {
    throw new Error("HASAB_API_KEY is not configured.");
  }

  const sourceIso3 = HASAB_LANGUAGE_MAP[sourceLanguage].iso3;
  const targetIso3 = HASAB_LANGUAGE_MAP[targetLanguage].iso3;
  const cacheKey = getCacheKey(trimmed, sourceIso3, targetIso3);
  const cached = translationCache.get(cacheKey);
  if (cached) {
    return { translatedText: cached, cached: true };
  }

  const response = await fetch(`${baseUrl}/translate`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      text: trimmed,
      source_language: sourceIso3,
      target_language: targetIso3,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Hasab translate failed (${response.status}): ${errText.slice(0, 200)}`);
  }

  const json = await response.json();
  const translatedText = extractTranslatedText(json);
  if (!translatedText) {
    throw new Error("Hasab translate returned an unexpected payload shape.");
  }

  setBoundedCache(cacheKey, translatedText);
  return { translatedText, cached: false };
}

export async function synthesizeWithHasab(
  text: string,
  language: SupportedLanguage,
  speakerName?: string
): Promise<{ audioBuffer: ArrayBuffer; contentType: string }> {
  const trimmed = text.trim().slice(0, 4800);
  if (!trimmed) {
    throw new Error("Cannot synthesize empty text.");
  }

  const { configured, apiKey, baseUrl, speakerName: defaultSpeaker } = getHasabConfig();
  if (!configured) {
    throw new Error("HASAB_API_KEY is not configured.");
  }

  const langCode = HASAB_LANGUAGE_MAP[language].iso2;
  const response = await fetch(`${baseUrl}/tts/synthesize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: trimmed,
      language: langCode,
      speaker_name: speakerName || defaultSpeaker,
      sample_rate: 16000,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Hasab TTS failed (${response.status}): ${errText.slice(0, 200)}`);
  }

  const contentType = response.headers.get("content-type") || "audio/wav";
  const audioBuffer = await response.arrayBuffer();
  if (audioBuffer.byteLength === 0) {
    throw new Error("Hasab TTS returned empty audio.");
  }

  return { audioBuffer, contentType };
}

export async function transcribeWithHasab(
  audioFile: Blob,
  fileName: string,
  language: SupportedLanguage
): Promise<string> {
  const { configured, apiKey, baseUrl } = getHasabConfig();
  if (!configured) {
    throw new Error("HASAB_API_KEY is not configured.");
  }

  // Strip MIME parameters like ";codecs=opus" so strict backend validators accept the upload
  const baseMime = (audioFile.type || "audio/wav").split(";")[0].trim() || "audio/wav";
  const bytes = await audioFile.arrayBuffer();
  const cleanBlob = new Blob([bytes], { type: baseMime });

  const formData = new FormData();
  formData.append("audio", cleanBlob, fileName);
  formData.append("source_language", HASAB_LANGUAGE_MAP[language].iso3);
  formData.append("timestamp", "false");
  formData.append("translate", "false");
  formData.append("summarize", "false");

  const response = await fetch(`${baseUrl}/upload-audio`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
    },
    body: formData,
    cache: "no-store",
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    if (response.status === 401) {
      throw new Error("Hasab API key is invalid or unauthorized (401).");
    }
    if (response.status === 402) {
      throw new Error("Hasab AI account has insufficient tokens (402).");
    }
    if (response.status === 422) {
      throw new Error(
        "Hasab could not process the recorded audio (422). Please speak clearly for at least 1 second and try again."
      );
    }
    throw new Error(`Hasab STT failed (${response.status}): ${errText.slice(0, 200)}`);
  }

  const json = await response.json();
  const transcript = extractTranscriptionText(json);
  if (!transcript) {
    throw new Error("Hasab STT returned no transcription text.");
  }

  return transcript;
}
