import { NextResponse } from "next/server";
import { getHasabConfig } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function GET() {
  const { configured, speakerName } = getHasabConfig();
  return NextResponse.json({
    configured,
    speakerName,
    supportedLanguages: SUPPORTED_LANGUAGES,
  });
}
