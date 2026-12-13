-- Run this script in the Supabase SQL Editor for the project used by index.html.
-- Then create your account in the website and run the administrator bootstrap
-- statement at the end of this file with your account email.

create table if not exists public.universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  region text not null default '',
  country text not null default 'Germany',
  description text not null,
  programs text not null default '',
  tuition text not null default '',
  semester_fee text not null default '',
  deadline text not null default '',
  qs_ranking text not null default '',
  qs_ranking_year text not null default '',
  additional_information text not null default '',
  official_url text not null,
  application_url text not null default '',
  created_at timestamptz not null default now(),
  constraint universities_name_city_unique unique (name, city)
);

alter table public.universities
  add column if not exists semester_fee text not null default '';

alter table public.universities
  add column if not exists region text not null default '',
  add column if not exists qs_ranking text not null default '',
  add column if not exists qs_ranking_year text not null default '',
  add column if not exists additional_information text not null default '';

create table if not exists public.university_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.universities enable row level security;
alter table public.university_admins enable row level security;

create or replace function public.is_university_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.university_admins as admins
    where admins.user_id = auth.uid()
  );
$$;

revoke all on function public.is_university_admin() from public;
grant execute on function public.is_university_admin() to authenticated;

create or replace function public.search_universities(search_term text default '')
returns setof public.universities
language sql
stable
as $$
  select university.*
  from public.universities as university
  where nullif(btrim(coalesce(search_term, '')), '') is null
    or concat_ws(
      ' ',
      university.name,
      university.city,
      university.region,
      university.country,
      university.programs,
      university.description,
      university.tuition,
      university.semester_fee,
      university.qs_ranking,
      university.qs_ranking_year,
      university.additional_information
    ) ilike '%' || left(btrim(coalesce(search_term, '')), 120) || '%'
  order by university.name, university.city;
$$;

drop function if exists public.search_public_universities(text);
create or replace function public.search_public_universities(search_term text default '')
returns table (
  name text,
  city text,
  region text,
  country text,
  programs text,
  tuition text,
  semester_fee text,
  deadline text,
  qs_ranking text,
  qs_ranking_year text,
  additional_information text,
  official_url text,
  application_url text,
  description text
)
language sql
stable
security definer
set search_path = ''
as $$
  select university.name, university.city, university.region, university.country,
         university.programs, university.tuition, university.semester_fee, university.deadline,
         university.qs_ranking, university.qs_ranking_year, university.additional_information,
         university.official_url, university.application_url, university.description
  from public.universities as university
  where nullif(btrim(coalesce(search_term, '')), '') is null
    or concat_ws(
      ' ',
      university.name,
      university.city,
      university.region,
      university.country,
      university.programs,
      university.tuition,
      university.semester_fee,
      university.deadline,
      university.qs_ranking,
      university.qs_ranking_year,
      university.additional_information,
      university.description,
      university.official_url,
      university.application_url
    ) ilike '%' || left(btrim(coalesce(search_term, '')), 120) || '%'
  order by university.name, university.city;
$$;

revoke all on function public.search_universities(text) from public;
revoke all on function public.search_universities(text) from anon;
grant execute on function public.search_universities(text) to authenticated;
revoke all on function public.search_public_universities(text) from public, anon, authenticated;
grant execute on function public.search_public_universities(text) to anon;
revoke all on public.universities from anon, public;
revoke all on public.university_admins from anon, public;
grant select, insert, update, delete on public.universities to authenticated;
grant select, insert, delete on public.university_admins to authenticated;

drop policy if exists "Signed-in users can view universities" on public.universities;
drop policy if exists "Anyone can view universities" on public.universities;
create policy "Signed-in users can view universities"
  on public.universities for select to authenticated
  using (true);

drop policy if exists "Admins can add universities" on public.universities;
create policy "Admins can add universities"
  on public.universities for insert to authenticated
  with check (public.is_university_admin());

drop policy if exists "Admins can update universities" on public.universities;
create policy "Admins can update universities"
  on public.universities for update to authenticated
  using (public.is_university_admin())
  with check (public.is_university_admin());

drop policy if exists "Admins can delete universities" on public.universities;
create policy "Admins can delete universities"
  on public.universities for delete to authenticated
  using (public.is_university_admin());

drop policy if exists "Users can view their own admin status" on public.university_admins;
create policy "Users can view their own admin status"
  on public.university_admins for select to authenticated
  using (user_id = auth.uid() or public.is_university_admin());

drop policy if exists "Admins can add administrators" on public.university_admins;
create policy "Admins can add administrators"
  on public.university_admins for insert to authenticated
  with check (public.is_university_admin());

drop policy if exists "Admins can remove administrators" on public.university_admins;
create policy "Admins can remove administrators"
  on public.university_admins for delete to authenticated
  using (public.is_university_admin());

insert into public.universities
  (name, city, region, country, description, programs, semester_fee, official_url)
values
  (
    'Technical University of Munich',
    'Munich',
    'Bavaria',
    'Germany',
    'Public university with study areas including engineering and natural sciences.',
    'Engineering, natural sciences',
    'EUR140-160',
    'https://www.tum.de/en/'
  ),
  (
    'Ludwig Maximilian University (LMU) Munich',
    'Munich',
    'Bavaria',
    'Germany',
    'Public university with study areas including medicine, humanities, and law.',
    'Medicine, humanities, law',
    'EUR140-160',
    'https://www.lmu.de/en/'
  ),
  (
    'RWTH Aachen University',
    'Aachen',
    'North Rhine-Westphalia',
    'Germany',
    'Public university with study areas including engineering and technology.',
    'Engineering, technology',
    'EUR300-350',
    'https://www.rwth-aachen.de/'
  ),
  (
    'University of Cologne',
    'Cologne',
    'North Rhine-Westphalia',
    'Germany',
    'Public university with study areas including economics, law, and medicine.',
    'Economics, law, medicine',
    'EUR280-320',
    'https://www.uni-koeln.de/en/'
  ),
  (
    'University of Bonn',
    'Bonn',
    'North Rhine-Westphalia',
    'Germany',
    'Public university with study areas including sciences and humanities.',
    'Sciences, humanities',
    'EUR300-320',
    'https://www.uni-bonn.de/en'
  ),
  (
    'TU Berlin',
    'Berlin',
    'Berlin',
    'Germany',
    'Public technical university with study areas including engineering and computer science.',
    'Engineering, computer science',
    'EUR300-320',
    'https://www.tu.berlin/en/'
  ),
  (
    'Free University of Berlin',
    'Berlin',
    'Berlin',
    'Germany',
    'Public university with study areas including humanities and social sciences.',
    'Humanities, social sciences',
    'EUR300-320',
    'https://www.fu-berlin.de/en/'
  ),
  (
    'Humboldt University of Berlin',
    'Berlin',
    'Berlin',
    'Germany',
    'Public university offering nearly 200 degree fields.',
    'Nearly 200 degree fields',
    'EUR300-320',
    'https://www.hu-berlin.de/en'
  ),
  (
    'University of Hamburg',
    'Hamburg',
    'Hamburg',
    'Germany',
    'Public university with study areas including economics, business, and data science.',
    'Economics, business, data science',
    'EUR310-340',
    'https://www.uni-hamburg.de/en.html'
  ),
  (
    'University of Goettingen',
    'Göttingen',
    'Lower Saxony',
    'Germany',
    'Public university with study areas including sciences and humanities.',
    'Sciences, humanities',
    'EUR390-420',
    'https://www.uni-goettingen.de/en/'
  ),
  (
    'Leibniz University Hannover',
    'Hannover',
    'Lower Saxony',
    'Germany',
    'Public university with study areas including engineering and natural sciences.',
    'Engineering, natural sciences',
    'EUR390-420',
    'https://www.uni-hannover.de/en/'
  ),
  (
    'TU Dresden',
    'Dresden',
    'Saxony',
    'Germany',
    'Public university with study areas including engineering and sciences.',
    'Engineering, sciences',
    'EUR260-300',
    'https://tu-dresden.de/?set_language=en'
  ),
  (
    'University of Leipzig',
    'Leipzig',
    'Saxony',
    'Germany',
    'Public university offering a wide range of fields.',
    'Wide range of fields',
    'EUR230-260',
    'https://www.uni-leipzig.de/en'
  ),
  (
    'Ruhr University Bochum',
    'Bochum',
    'North Rhine-Westphalia',
    'Germany',
    'Public university offering engineering, sciences, and humanities.',
    'Engineering, sciences, humanities',
    'EUR300-320',
    'https://www.ruhr-uni-bochum.de/en'
  ),
  (
    'Johannes Gutenberg University Mainz',
    'Mainz',
    'Rhineland-Palatinate',
    'Germany',
    'Public university with study areas including humanities and sciences.',
    'Humanities, sciences',
    'EUR300-320',
    'https://www.uni-mainz.de/eng/'
  ),
  (
    'University of Bremen',
    'Bremen',
    'Bremen',
    'Germany',
    'Public university offering sciences and engineering.',
    'Sciences, engineering',
    'EUR350-400',
    'https://www.uni-bremen.de/en'
  ),
  (
    'Kiel University',
    'Kiel',
    'Schleswig-Holstein',
    'Germany',
    'Public university with study areas including sciences and medicine.',
    'Sciences, medicine',
    'EUR170-200',
    'https://www.uni-kiel.de/en/'
  )
on conflict (name, city) do update
set region = excluded.region,
    programs = excluded.programs,
    semester_fee = excluded.semester_fee;

-- After creating and confirming your account, replace the email below and
-- run this statement in the SQL Editor to make your account an administrator.
-- insert into public.university_admins (user_id)
-- select id from auth.users where email = 'you@example.com'
-- on conflict (user_id) do nothing;
