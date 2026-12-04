-- Family Club Schema (Supabase Postgres + Row-Level Security)
-- Privacy-First: No real names, photos, phone numbers, or locations of children.

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  family_code text unique not null,
  pin_hash text not null,
  preferred_locale text not null default 'om' check (preferred_locale in ('om', 'am', 'en')),
  streak_weeks int not null default 0,
  last_active_at timestamptz default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.children (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  nickname text not null check (char_length(nickname) <= 24),
  avatar_id text not null default 'sun',
  age_band text not null check (age_band in ('5-7', '8-10')),
  created_at timestamptz not null default now()
);

create table if not exists public.levels (
  id int primary key,
  slug text unique not null,
  title jsonb not null,
  description jsonb not null,
  sort_order int not null
);

create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  level_id int not null references public.levels(id) on delete cascade,
  slides jsonb not null
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  level_id int not null references public.levels(id) on delete cascade,
  question_order int not null,
  safety_topic text not null,
  prompt jsonb not null,
  options jsonb not null,
  correct_option_id text not null
);

create table if not exists public.quiz_answers (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  question_id uuid not null references public.quiz_questions(id) on delete cascade,
  selected_option_id text not null,
  is_correct boolean not null,
  answered_at timestamptz not null default now()
);

create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  level_id int not null references public.levels(id) on delete cascade,
  story_completed boolean not null default false,
  quiz_passed boolean not null default false,
  needs_parent_chat boolean not null default false,
  flagged_topic text,
  updated_at timestamptz not null default now(),
  unique (child_id, level_id)
);

create table if not exists public.family_missions (
  id uuid primary key default gen_random_uuid(),
  level_id int unique not null references public.levels(id) on delete cascade,
  title jsonb not null,
  conversation_card jsonb not null,
  activity jsonb not null,
  what_to_say jsonb not null,
  what_to_avoid jsonb not null
);

create table if not exists public.mission_completions (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  mission_id uuid not null references public.family_missions(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (family_id, mission_id)
);

-- Enable Row-Level Security
alter table public.families enable row level security;
alter table public.children enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.progress enable row level security;
alter table public.mission_completions enable row level security;
alter table public.levels enable row level security;
alter table public.stories enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.family_missions enable row level security;

-- Public curriculum read policies
create policy "Public read levels" on public.levels for select using (true);
create policy "Public read stories" on public.stories for select using (true);
create policy "Public read quiz_questions" on public.quiz_questions for select using (true);
create policy "Public read family_missions" on public.family_missions for select using (true);

-- Family-scoped RLS policies
create policy "Family owner access" on public.families
  for all using (auth.uid() = auth_user_id);

create policy "Family children access" on public.children
  for all using (
    exists (select 1 from public.families f where f.id = family_id and f.auth_user_id = auth.uid())
  );

create policy "Family progress access" on public.progress
  for all using (
    exists (
      select 1 from public.children c
      join public.families f on f.id = c.family_id
      where c.id = child_id and f.auth_user_id = auth.uid()
    )
  );

create policy "Family quiz_answers access" on public.quiz_answers
  for all using (
    exists (
      select 1 from public.children c
      join public.families f on f.id = c.family_id
      where c.id = child_id and f.auth_user_id = auth.uid()
    )
  );

create policy "Family mission_completions access" on public.mission_completions
  for all using (
    exists (select 1 from public.families f where f.id = family_id and f.auth_user_id = auth.uid())
  );

-- Anonymous aggregate stats function for NGO/Teacher Admin Dashboard (Zero personal data)
create or replace function public.get_admin_aggregate_stats()
returns jsonb
language sql
security definer
as $$
  select jsonb_build_object(
    'total_families', (select count(*) from public.families),
    'completions_per_level', (
      select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
      from (
        select level_id, count(*) filter (where quiz_passed) as completions
        from public.progress
        group by level_id
        order by level_id
      ) t
    ),
    'most_missed_topics', (
      select coalesce(jsonb_agg(row_to_json(m)), '[]'::jsonb)
      from (
        select q.safety_topic, count(*) as missed_count
        from public.quiz_answers a
        join public.quiz_questions q on q.id = a.question_id
        where a.is_correct = false
        group by q.safety_topic
        order by missed_count desc
        limit 5
      ) m
    )
  );
$$;
