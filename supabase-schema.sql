-- ============================================================
-- MUSIC APP - SUPABASE SCHEMA
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- CORE TABLES
-- ============================================================

create table artists (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  bio text,
  profile_image jsonb default '{"url": "", "file_path": "", "source": "url"}',
  created_at timestamptz default now()
);

create table albums (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  artist_id uuid references artists(id) on delete set null,
  cover_image jsonb default '{"url": "", "file_path": "", "source": "url"}',
  release_date date,
  created_at timestamptz default now()
);

create table songs (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  duration integer, -- seconds
  release_date date,
  album_id uuid references albums(id) on delete set null,
  cover_image jsonb default '{"url": "", "file_path": "", "source": "url"}',
  created_at timestamptz default now()
);

create table playlists (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  cover_image jsonb default '{"url": "", "file_path": "", "source": "url"}',
  created_at timestamptz default now()
);

create table platforms (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  logo text, -- URL to platform logo/icon
  color text, -- brand color hex
  created_at timestamptz default now()
);

-- ============================================================
-- JOIN TABLES
-- ============================================================

create table song_artists (
  song_id uuid references songs(id) on delete cascade,
  artist_id uuid references artists(id) on delete cascade,
  role text default 'primary', -- primary, featured, producer
  primary key (song_id, artist_id)
);

create table song_streaming_links (
  id uuid primary key default uuid_generate_v4(),
  song_id uuid references songs(id) on delete cascade,
  platform_id uuid references platforms(id) on delete cascade,
  url text not null,
  unique(song_id, platform_id)
);

create table playlist_songs (
  playlist_id uuid references playlists(id) on delete cascade,
  song_id uuid references songs(id) on delete cascade,
  position integer not null default 0,
  primary key (playlist_id, song_id)
);

-- ============================================================
-- HOMEPAGE SECTIONS (Admin-controlled)
-- ============================================================

create table sections (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  type text not null check (type in ('songs', 'albums', 'artists', 'playlists')),
  position integer not null default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table section_items (
  id uuid primary key default uuid_generate_v4(),
  section_id uuid references sections(id) on delete cascade,
  item_id uuid not null, -- references songs/albums/artists/playlists
  position integer not null default 0
);

-- ============================================================
-- USER ROLES
-- ============================================================

create table user_roles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade unique,
  is_admin boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table artists enable row level security;
alter table albums enable row level security;
alter table songs enable row level security;
alter table playlists enable row level security;
alter table platforms enable row level security;
alter table song_artists enable row level security;
alter table song_streaming_links enable row level security;
alter table playlist_songs enable row level security;
alter table sections enable row level security;
alter table section_items enable row level security;
alter table user_roles enable row level security;

-- Public read access
create policy "Public read artists" on artists for select using (true);
create policy "Public read albums" on albums for select using (true);
create policy "Public read songs" on songs for select using (true);
create policy "Public read playlists" on playlists for select using (true);
create policy "Public read platforms" on platforms for select using (true);
create policy "Public read song_artists" on song_artists for select using (true);
create policy "Public read song_streaming_links" on song_streaming_links for select using (true);
create policy "Public read playlist_songs" on playlist_songs for select using (true);
create policy "Public read sections" on sections for select using (true);
create policy "Public read section_items" on section_items for select using (true);

-- Admin write access helper function
create or replace function is_admin()
returns boolean as $$
  select exists (
    select 1 from user_roles
    where user_id = auth.uid() and is_admin = true
  );
$$ language sql security definer;

-- Admin full access policies
create policy "Admin all artists" on artists for all using (is_admin());
create policy "Admin all albums" on albums for all using (is_admin());
create policy "Admin all songs" on songs for all using (is_admin());
create policy "Admin all playlists" on playlists for all using (is_admin());
create policy "Admin all platforms" on platforms for all using (is_admin());
create policy "Admin all song_artists" on song_artists for all using (is_admin());
create policy "Admin all song_streaming_links" on song_streaming_links for all using (is_admin());
create policy "Admin all playlist_songs" on playlist_songs for all using (is_admin());
create policy "Admin all sections" on sections for all using (is_admin());
create policy "Admin all section_items" on section_items for all using (is_admin());
create policy "Admin read user_roles" on user_roles for select using (is_admin());

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================

insert into storage.buckets (id, name, public) values ('music-images', 'music-images', true);

create policy "Public read music-images" on storage.objects
  for select using (bucket_id = 'music-images');

create policy "Admin upload music-images" on storage.objects
  for insert with check (bucket_id = 'music-images' and is_admin());

create policy "Admin delete music-images" on storage.objects
  for delete using (bucket_id = 'music-images' and is_admin());

-- ============================================================
-- SEED DATA - Platforms
-- ============================================================

insert into platforms (name, logo, color) values
  ('Spotify', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/168px-Spotify_logo_without_text.svg.png', '#1DB954'),
  ('Apple Music', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Apple_Music_icon.svg/2048px-Apple_Music_icon.svg.png', '#FC3C44'),
  ('YouTube Music', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Youtube_Music_icon.svg/2048px-Youtube_Music_icon.svg.png', '#FF0000'),
  ('Amazon Music', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Amazon_Music_logo.svg/2560px-Amazon_Music_logo.svg.png', '#00A8E1'),
  ('Tidal', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Tidal_%28service%29_logo.svg/2560px-Tidal_%28service%29_logo.svg.png', '#000000');

-- ============================================================
-- MAKE FIRST USER ADMIN (run after signing up)
-- UPDATE user_roles SET is_admin = true WHERE user_id = 'your-user-id';
-- OR insert: INSERT INTO user_roles (user_id, is_admin) VALUES ('your-user-id', true);
-- ============================================================
