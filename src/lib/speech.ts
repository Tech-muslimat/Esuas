"use client";

import { SupportedLanguage } from "@/types/dashboard";

const BCP47_BY_LANGUAGE: Record<SupportedLanguage, string> = {
  English: "en-US",
  Amharic: "am-ET",
  "Afaan Oromoo": "om-ET",
  Somali: "so-SO",
};

let activeAudio: HTMLAudioElement | null = null;
let activeAudioUrl: string | null = null;

function cleanupActiveAudio() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = "";
    } catch {
      // Ignore cleanup errors
    }
    activeAudio = null;
  }
  if (activeAudioUrl) {
    URL.revokeObjectURL(activeAudioUrl);
    activeAudioUrl = null;
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakText(
  text: string,
  onEnd?: () => void,
  languageOrBcp47: SupportedLanguage | string = "en-US"
): boolean {
  stopSpeaking();
  if (!isSpeechSupported()) {
    onEnd?.();
    return false;
  }
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const mapped =
      languageOrBcp47 in BCP47_BY_LANGUAGE
        ? BCP47_BY_LANGUAGE[languageOrBcp47 as SupportedLanguage]
        : languageOrBcp47;
    if (mapped) {
      utterance.lang = mapped;
    }
    utterance.rate = 0.96;
    utterance.pitch = 1.02;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export interface SpeakTutorOptions {
  language: SupportedLanguage;
  isOnline: boolean;
  speakerName?: string;
  onEnd?: () => void;
}

/**
 * Plays natural multilingual speech via `/api/hasab/tts` when online and configured,
 * falling back seamlessly to browser `speechSynthesis` when offline or unconfigured.
 */
export async function speakTutorText(
  text: string,
  options: SpeakTutorOptions
): Promise<"hasab" | "browser" | "unavailable"> {
  const trimmed = text.trim();
  if (!trimmed) {
    options.onEnd?.();
    return "unavailable";
  }

  stopSpeaking();

  if (options.isOnline && typeof window !== "undefined") {
    try {
      const response = await fetch("/api/hasab/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: trimmed,
          language: options.language,
          speakerName: options.speakerName,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          activeAudio = audio;
          activeAudioUrl = url;

          const finish = () => {
            if (activeAudio === audio) {
              cleanupActiveAudio();
            } else {
              URL.revokeObjectURL(url);
            }
            options.onEnd?.();
          };

          audio.onended = finish;
          audio.onerror = finish;
          await audio.play();
          return "hasab";
        }
      }
    } catch {
      // Fall back to browser speech synthesis below
    }
  }

  const started = speakText(trimmed, options.onEnd, options.language);
  return started ? "browser" : "unavailable";
}

export function stopSpeaking(): void {
  cleanupActiveAudio();
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}
