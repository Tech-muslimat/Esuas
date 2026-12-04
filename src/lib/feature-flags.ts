/**
 * Feature flag to gate non-core Safe Steps extras (AI Tutor, Community,
 * Moderator, Daily SMS, Events). Default is false to keep focus on Family Club.
 * Set NEXT_PUBLIC_SHOW_EXTRAS=true in .env.local to restore them.
 */
export const SHOW_EXTRAS = process.env.NEXT_PUBLIC_SHOW_EXTRAS === "true";
