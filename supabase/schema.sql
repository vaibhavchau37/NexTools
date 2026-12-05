-- Run this SQL in your Supabase SQL Editor to set up real-time tables

-- 1. Tools table
CREATE TABLE IF NOT EXISTS public.tools (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  pricing TEXT NOT NULL DEFAULT 'Freemium',
  url TEXT NOT NULL UNIQUE,
  logo TEXT DEFAULT '',
  rating NUMERIC(2,1) DEFAULT 4.5,
  votes INTEGER DEFAULT 0,
  verified BOOLEAN DEFAULT FALSE,
  featured BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT TRUE,
  is_trending BOOLEAN DEFAULT FALSE,
  date_added DATE DEFAULT CURRENT_DATE,
  bg_color TEXT DEFAULT '#2563eb',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('approved', 'pending', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. AI News table
CREATE TABLE IF NOT EXISTS public.ai_news (
  id BIGSERIAL PRIMARY KEY,
  date TEXT NOT NULL,
  tag TEXT NOT NULL,
  title TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL,
  url TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Atomic upvote / un-upvote RPC
CREATE OR REPLACE FUNCTION public.increment_tool_vote(tool_id BIGINT, delta INTEGER DEFAULT 1)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.tools
  SET votes = GREATEST(0, votes + delta)
  WHERE id = tool_id;
END;
$$;

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_news ENABLE ROW LEVEL SECURITY;

-- Public read access for approved tools (and pending for admin UI)
CREATE POLICY "Allow public read tools"
  ON public.tools FOR SELECT
  USING (true);

-- Anyone can submit a new tool (defaults to pending)
CREATE POLICY "Allow public insert pending tools"
  ON public.tools FOR INSERT
  WITH CHECK (status = 'pending');

-- Allow updates (for admin approval toggle; restrict to authenticated role in production)
CREATE POLICY "Allow public update tools"
  ON public.tools FOR UPDATE
  USING (true);

CREATE POLICY "Allow public delete tools"
  ON public.tools FOR DELETE
  USING (true);

CREATE POLICY "Allow public read ai_news"
  ON public.ai_news FOR SELECT
  USING (true);

-- 5. Enable Supabase Realtime on both tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.tools;
ALTER PUBLICATION supabase_realtime ADD TABLE public.ai_news;

-- 6. Tool Views counter & Reviews table (for TAAFT-style Explore pages)
ALTER TABLE public.tools ADD COLUMN IF NOT EXISTS views INTEGER DEFAULT 120;

CREATE OR REPLACE FUNCTION public.increment_tool_view(tool_id BIGINT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.tools
  SET views = COALESCE(views, 0) + 1
  WHERE id = tool_id;
END;
$$;

CREATE TABLE IF NOT EXISTS public.tool_reviews (
  id BIGSERIAL PRIMARY KEY,
  tool_id BIGINT REFERENCES public.tools(id) ON DELETE CASCADE,
  author TEXT NOT NULL DEFAULT 'Community Member',
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.tool_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read tool_reviews"
  ON public.tool_reviews FOR SELECT USING (true);

CREATE POLICY "Allow public insert tool_reviews"
  ON public.tool_reviews FOR INSERT WITH CHECK (true);

ALTER PUBLICATION supabase_realtime ADD TABLE public.tool_reviews;
