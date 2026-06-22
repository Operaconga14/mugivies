-- Per-user personalization for the MugiAI Studio.
CREATE TABLE IF NOT EXISTS mugi_ai_settings (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  expertise_level VARCHAR(20) NOT NULL DEFAULT 'intermediate'
    CHECK (expertise_level IN ('beginner', 'intermediate', 'pro')),
  response_tone VARCHAR(20) NOT NULL DEFAULT 'encouraging'
    CHECK (response_tone IN ('encouraging', 'concise', 'technical', 'playful')),
  focus VARCHAR(20) NOT NULL DEFAULT 'balanced'
    CHECK (focus IN ('balanced', 'production', 'theory', 'songwriting', 'performance')),
  default_genre VARCHAR(60),
  default_model VARCHAR(120) NOT NULL DEFAULT 'meta-llama/Llama-3.3-70B-Instruct',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
