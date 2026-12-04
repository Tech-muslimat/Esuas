-- Family Club Seed Data (3 Levels, 3 Questions Each, Sample Missions in en/om/am)
-- Translations in om/am marked [Needs native review]

insert into public.levels (id, slug, title, description, sort_order) values
(
  1,
  'my-body-belongs-to-me',
  '{"en":"My body belongs to me","om":"Qaamni koo kan kooti [Needs native review]","am":"ሰውነቴ የራሴ ነው [Needs native review]"}'::jsonb,
  '{"en":"Body autonomy, greetings, and safe boundaries.","om":"Bilisa qaamaa fi daangaa nageenyaa. [Needs native review]","am":"የሰውነት ሉዓላዊነት እና ደህንነታዊ ድንበሮች። [Needs native review]"}'::jsonb,
  1
),
(
  2,
  'safe-and-unsafe-secrets',
  '{"en":"Safe and unsafe secrets / saying no","om":"Iccitii nageenyaa fi balaa / lakki jechuu [Needs native review]","am":"ደህንነታዊ እና አደገኛ ሚስጥሮች / እምቢ ማለት [Needs native review]"}'::jsonb,
  '{"en":"Happy surprises vs. unsafe secrets and telling trusted adults.","om":"Dinqisiifannaa gammachuu fi iccitii sodaa addaan baasuu. [Needs native review]","am":"አስደሳች ድንቆች እና አደገኛ ሚስጥሮችን መለየት። [Needs native review]"}'::jsonb,
  2
),
(
  3,
  'respect-and-being-a-protector',
  '{"en":"Respect and being a protector","om":"Kabajaa fi eegduu ta''uu [Needs native review]","am":"መከባበር እና ጠባቂ መሆን [Needs native review]"}'::jsonb,
  '{"en":"Kindness, listening to stop, and how boys and fathers protect safety.","om":"Kabaja walii fi gahee dhiiraa fi abbootii. [Needs native review]","am":"መከባበር፣ ማቆምን መስማት እና የወንዶችና የአባቶች ሚና። [Needs native review]"}'::jsonb,
  3
)
on conflict (id) do nothing;
