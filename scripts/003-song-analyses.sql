-- MugiAI generated music analysis reports
CREATE TABLE IF NOT EXISTS song_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(120) NOT NULL,
  genre VARCHAR(60) NOT NULL,
  mood VARCHAR(120),
  description TEXT,
  analysis JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for listing a user's analyses newest-first
CREATE INDEX IF NOT EXISTS idx_song_analyses_user_created
  ON song_analyses (user_id, created_at DESC);
