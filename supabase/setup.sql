-- Run this once in the Supabase dashboard: SQL Editor > New query > Run.
-- It creates the tables, the rules about who may change them, and the starting content.

begin;

-- ---------------------------------------------------------------- the owner --
-- Who may edit. This schema is not reachable from the website, so the only way
-- to add an owner is to run SQL in the dashboard (see owner.sql).
create schema private;
revoke all on schema private from public;

create table private.owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table private.owners enable row level security; -- with no policies, so nobody can read it directly

-- True when the person making the request is the owner. Every rule below uses it.
create function public.is_owner() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from private.owners where user_id = (select auth.uid())) $$;

revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon, authenticated;

-- ------------------------------------------------------------------ content --
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null check (title <> ''),
  description text not null default '',
  tools text[] not null default '{}',
  category text not null default '',
  topics text[] not null default '{}',
  live text check (live ~ '^(https?://|/)'),
  github text check (github ~ '^(https?://|/)'),
  image text,
  image_alt text not null default '',
  note text not null default ''
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  date date not null default current_date,
  title text not null check (title <> ''),
  summary text not null default '',
  url text not null check (url ~ '^(https?://|/)')
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and slug <> 'new'),
  date date not null default current_date,
  title text not null check (title <> ''),
  summary text not null default '',
  body jsonb not null,
  published boolean not null default false
);

-- -------------------------------------------------------------------- rules --
-- Everyone can read. Only the owner can add, change or delete, or see drafts.
alter table public.projects enable row level security;
alter table public.articles enable row level security;
alter table public.posts enable row level security;

revoke all on public.projects, public.articles, public.posts from anon, authenticated;
grant select on public.projects, public.articles, public.posts to anon, authenticated;
grant insert, update, delete on public.projects, public.articles, public.posts to authenticated;

create policy "Anyone can read projects" on public.projects for select to anon, authenticated using (true);
create policy "Anyone can read articles" on public.articles for select to anon, authenticated using (true);
create policy "Anyone can read published posts" on public.posts for select to anon, authenticated
  using (published or (select public.is_owner()));

create policy "Owner edits projects" on public.projects for all to authenticated
  using ((select public.is_owner())) with check ((select public.is_owner()));
create policy "Owner edits articles" on public.articles for all to authenticated
  using ((select public.is_owner())) with check ((select public.is_owner()));
create policy "Owner edits posts" on public.posts for all to authenticated
  using ((select public.is_owner())) with check ((select public.is_owner()));

-- ------------------------------------------------------------------- images --
-- Anyone with an image's address can view it. Only the owner can upload or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images', 'images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "Owner manages images" on storage.objects for all to authenticated
  using (bucket_id = 'images' and (select public.is_owner()))
  with check (bucket_id = 'images' and (select public.is_owner()));

-- --------------------------------------------------------- starting content --
-- The site lists the newest first, so these are dated a minute apart.
insert into public.projects (created_at, title, description, tools, category, topics, live, github, image, image_alt, note) values
  (now() - interval '1 minutes', 'Introduction to neural networks',
   'An interactive essay that slows a neural network down until you can watch every multiplication, error signal and weight update.',
   array['React','Vite'], 'Interactive essay', array['Machine learning','AI','Neural networks','Backpropagation','Education','Data visualization','JavaScript'],
   '/articles/introduction-to-neural-networks/', 'https://github.com/jadensimmons18/nn-visualizer',
   'network', '', ''),
  (now() - interval '2 minutes', 'Finance Manager',
   'Log every transaction, review monthly spending, and see which categories take the biggest bite out of your budget.',
   array['React','Express','MongoDB'], 'Web app', array['Full-stack','Finance','Budgeting','Money','Spending'],
   null, 'https://github.com/COP-4331-Summer26/finance-manager-web-app',
   '/projects/finance-manager.jpg', 'Finance Manager dashboard with a ring chart of spending by category', ''),
  (now() - interval '3 minutes', 'Contact Manager',
   'Add, edit, search and delete contacts in one place. A full-stack app for keeping your network organized and easy to find.',
   array['PHP','MySQL','JavaScript'], 'Web app', array['Full-stack','Contacts','Address book','CRUD'],
   null, null,
   '/projects/contact-manager.jpg', 'Contact Manager showing a grid of contact cards', 'Offline for now'),
  (now() - interval '4 minutes', 'Custom VM & Language Parser',
   'A full compiler pipeline in C: a lexer, a recursive-descent parser and a code generator, feeding a stack-based virtual machine with more than 20 instructions.',
   array['C'], 'Systems programming', array['Compilers','Virtual machine','VM','Lexer','Parser','Programming languages'],
   null, 'https://github.com/jadensimmons18/Custom-Virtual-Machine-Language-Parser',
   '/projects/custom-vm.jpg', 'Terminal listing of generated virtual machine instructions', '');

insert into public.articles (date, title, summary, url) values
  ('2026-12-22', 'Introduction to neural networks',
   'One training step on real handwritten digits, paused long enough to follow each number from the pixels to the updated weights.',
   '/articles/introduction-to-neural-networks/');

commit;
