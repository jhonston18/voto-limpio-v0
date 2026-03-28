-- Create candidates table for Voto Limpio
CREATE TABLE IF NOT EXISTS public.candidates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  dni TEXT UNIQUE,
  party TEXT NOT NULL,
  party_logo_url TEXT,
  photo_url TEXT,
  position TEXT NOT NULL CHECK (position IN ('Presidente', 'Vicepresidente', 'Congresista', 'Gobernador Regional', 'Alcalde')),
  region TEXT,
  ai_score INTEGER NOT NULL DEFAULT 50 CHECK (ai_score >= 0 AND ai_score <= 100),
  ai_analysis_summary TEXT,
  sentiment_score DECIMAL(3,2) CHECK (sentiment_score >= -1 AND sentiment_score <= 1),
  legal_background TEXT,
  news_sources JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster searches
CREATE INDEX IF NOT EXISTS idx_candidates_party ON public.candidates(party);
CREATE INDEX IF NOT EXISTS idx_candidates_position ON public.candidates(position);
CREATE INDEX IF NOT EXISTS idx_candidates_region ON public.candidates(region);
CREATE INDEX IF NOT EXISTS idx_candidates_ai_score ON public.candidates(ai_score);
CREATE INDEX IF NOT EXISTS idx_candidates_full_name ON public.candidates USING gin(to_tsvector('spanish', full_name));

-- Enable RLS
ALTER TABLE public.candidates ENABLE ROW LEVEL SECURITY;

-- Allow public read access (no auth required for viewing candidates)
CREATE POLICY "Allow public read access" ON public.candidates
  FOR SELECT USING (true);
