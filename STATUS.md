# Family Club (Safe Steps) — Project Status

## Working (Live in Browser)
- **Family Club Core Flow**: Child watches 3-slide Level 1–3 stories → answers 3-question multiple-choice picture quizzes → unlocks Weekly Family Missions → updates Shared Family Streak.
- **Audio Narration**: Browser Web Speech read-aloud toggle on child stories and 5 Safe Helpers.
- **Rule-Based Parent Coaching**: `evaluateSafetyQuizUncertainty` in `src/lib/safety-rules.ts` flags missed key safety topics (e.g. `unsafe_secrets`) and displays a gentle, private parent prompt with *What to say / What to avoid*.
- **Custom 4-Digit Parent PIN Gate**: First-time family setup requires creating a custom 4-digit PIN (no default PIN) before leaving the child view or opening Parent/Adult views.
- **Language Switching**: Afaan Oromo, Amharic, and English UI/seed labels from `messages/*.json`.
- **PWA Story Caching**: Service worker (`public/sw.js`) caches core story routes after first load.
- **Feature Gating**: Non-core extras (`ai-tutor`, `community`, `moderator`, `daily-sms`, `events`) are hidden behind `NEXT_PUBLIC_SHOW_EXTRAS=false` and unused components are parked in `_parked/`.

## Simulated (Local Browser Demo)
- **Persistence**: Family profile, progress, missions, and aggregate missed-topic counts are stored in `localStorage` rather than a live Supabase instance.
- **Admin Aggregates (`/admin`)**: Combines baseline demo counts with live session missed-topic tallies (zero personal data).
- **Support Contacts**: "Need help?" modal and `/help-support` display clearly marked `[Placeholder]` entries until verified local Ethiopian helplines are configured.
- **Translations**: `messages/om.json` (Afaan Oromo) and `messages/am.json` (Amharic) are marked `[Needs native review]`.
- **Offline Simulation Toggle**: Settings toggle simulates offline mode in the UI.

## Planned (Next Steps)
- Connect Supabase client (`supabase/migrations/001_family_club_schema.sql` & `supabase/seed.sql`) with Postgres Row-Level Security.
- Native linguistic review of Afaan Oromo and Amharic story & mission copy.
- Populate verified regional Ethiopian support/helpline contacts.
- Future roadmap (not built): Premium 1-to-1 educator coaching, rewards store, Somali/Tigrinya/Arabic story packs.
