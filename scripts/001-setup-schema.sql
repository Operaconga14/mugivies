-- ============================================================================
-- MuGivies — Core schema
-- A normalized (3NF) data model for a global music community platform.
-- Conventions: UUID primary keys, TIMESTAMPTZ everywhere, FKs indexed,
-- CHECK constraints for enumerated values, created_at/updated_at on entities.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Users: authentication + core identity
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         VARCHAR(255) NOT NULL UNIQUE,
  username      VARCHAR(40)  NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,
  name          VARCHAR(120) NOT NULL,
  profile_type  VARCHAR(20)  NOT NULL DEFAULT 'fan'
                CHECK (profile_type IN ('musician','venue','promoter','fan','employer')),
  avatar_url    TEXT,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_users_profile_type ON users(profile_type);

-- ----------------------------------------------------------------------------
-- Profiles: rich, extended profile data (1:1 with users)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS profiles (
  user_id     UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  headline    VARCHAR(160),
  bio         TEXT,
  city        VARCHAR(120),
  country     VARCHAR(120),
  website     TEXT,
  genres      TEXT[] NOT NULL DEFAULT '{}',
  instruments TEXT[] NOT NULL DEFAULT '{}',
  socials     JSONB  NOT NULL DEFAULT '{}'::jsonb,
  banner_url  TEXT,
  gallery     JSONB  NOT NULL DEFAULT '[]'::jsonb,  -- [{url,type,caption}]
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_profiles_city ON profiles(city);
CREATE INDEX IF NOT EXISTS idx_profiles_genres ON profiles USING GIN (genres);

-- ----------------------------------------------------------------------------
-- Sessions: server-side session store for cookie auth
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS sessions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

-- ----------------------------------------------------------------------------
-- Follows: directed social graph
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS follows (
  follower_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id <> following_id)
);
CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id);

-- ----------------------------------------------------------------------------
-- Gigs: events that musicians/venues/promoters host
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS gigs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title        VARCHAR(160) NOT NULL,
  description  TEXT,
  venue_name   VARCHAR(160),
  city         VARCHAR(120) NOT NULL,
  country      VARCHAR(120) NOT NULL,
  genre        VARCHAR(60)  NOT NULL,
  event_date   TIMESTAMPTZ  NOT NULL,
  payment_min  INTEGER,
  payment_max  INTEGER,
  currency     VARCHAR(3)   NOT NULL DEFAULT 'USD',
  capacity     INTEGER,
  image_url    TEXT,
  status       VARCHAR(20)  NOT NULL DEFAULT 'open'
               CHECK (status IN ('open','booked','cancelled','completed')),
  created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_gigs_host ON gigs(host_id);
CREATE INDEX IF NOT EXISTS idx_gigs_event_date ON gigs(event_date);
CREATE INDEX IF NOT EXISTS idx_gigs_genre ON gigs(genre);
CREATE INDEX IF NOT EXISTS idx_gigs_city ON gigs(city);
CREATE INDEX IF NOT EXISTS idx_gigs_status_date ON gigs(status, event_date);

-- ----------------------------------------------------------------------------
-- Gig RSVPs: attendance / interest
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS gig_rsvps (
  gig_id     UUID NOT NULL REFERENCES gigs(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status     VARCHAR(20) NOT NULL DEFAULT 'going'
             CHECK (status IN ('going','interested')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (gig_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_gig_rsvps_user ON gig_rsvps(user_id);

-- ----------------------------------------------------------------------------
-- Jobs: music industry job postings
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS jobs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title        VARCHAR(160) NOT NULL,
  company      VARCHAR(160) NOT NULL,
  description  TEXT NOT NULL,
  location     VARCHAR(160) NOT NULL,
  remote       BOOLEAN NOT NULL DEFAULT false,
  job_type     VARCHAR(20) NOT NULL DEFAULT 'full_time'
               CHECK (job_type IN ('full_time','part_time','contract','gig','internship')),
  genre        VARCHAR(60),
  salary_min   INTEGER,
  salary_max   INTEGER,
  currency     VARCHAR(3) NOT NULL DEFAULT 'USD',
  status       VARCHAR(20) NOT NULL DEFAULT 'open'
               CHECK (status IN ('open','closed')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_jobs_employer ON jobs(employer_id);
CREATE INDEX IF NOT EXISTS idx_jobs_type ON jobs(job_type);
CREATE INDEX IF NOT EXISTS idx_jobs_status_created ON jobs(status, created_at DESC);

-- ----------------------------------------------------------------------------
-- Job applications: with status tracking
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_applications (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id       UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  applicant_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cover_letter TEXT,
  status       VARCHAR(20) NOT NULL DEFAULT 'submitted'
               CHECK (status IN ('submitted','reviewing','shortlisted','rejected','hired')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (job_id, applicant_id)
);
CREATE INDEX IF NOT EXISTS idx_applications_job ON job_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_applicant ON job_applications(applicant_id);

-- ----------------------------------------------------------------------------
-- Posts: community feed (text + optional media)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS posts (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content    TEXT NOT NULL,
  media_url  TEXT,
  media_type VARCHAR(10) CHECK (media_type IN ('image','audio','video')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_posts_author ON posts(author_id);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);

-- ----------------------------------------------------------------------------
-- Comments
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS comments (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id    UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_comments_post ON comments(post_id, created_at);

-- ----------------------------------------------------------------------------
-- Reactions: one reaction per user per post
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reactions (
  post_id    UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type       VARCHAR(10) NOT NULL DEFAULT 'fire'
             CHECK (type IN ('fire','love','wow','clap')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (post_id, user_id)
);

-- ----------------------------------------------------------------------------
-- Messages: direct messaging (real-time ready)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS messages (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content      TEXT NOT NULL,
  read_at      TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (sender_id <> recipient_id)
);
-- Fast conversation lookups in both directions
CREATE INDEX IF NOT EXISTS idx_messages_pair ON messages(sender_id, recipient_id, created_at);
CREATE INDEX IF NOT EXISTS idx_messages_recipient ON messages(recipient_id, read_at);

-- ----------------------------------------------------------------------------
-- Notifications
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  actor_id   UUID REFERENCES users(id) ON DELETE SET NULL,
  type       VARCHAR(20) NOT NULL
             CHECK (type IN ('follow','reaction','comment','rsvp','application','message')),
  entity_id  UUID,
  body       VARCHAR(280),
  read_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, created_at DESC);
