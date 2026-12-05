import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const AUTO_APPROVE = process.env.AUTO_APPROVE !== 'false';

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

function inferCategory(text = '') {
  const t = text.toLowerCase();
  if (t.includes('video') || t.includes('audio') || t.includes('voice') || t.includes('music') || t.includes('speech')) return 'video-audio';
  if (t.includes('image') || t.includes('art') || t.includes('diffusion') || t.includes('3d') || t.includes('flux')) return 'image-art';
  if (t.includes('code') || t.includes('developer') || t.includes('github') || t.includes('ide') || t.includes('sdk')) return 'code-dev';
  if (t.includes('write') || t.includes('copy') || t.includes('blog')) return 'writing-content';
  if (t.includes('seo') || t.includes('marketing')) return 'seo';
  if (t.includes('research') || t.includes('paper') || t.includes('science')) return 'data-research';
  if (t.includes('agent') || t.includes('mcp') || t.includes('autonomous')) return 'ai-agents';
  if (t.includes('workflow') || t.includes('automation')) return 'productivity';
  return 'chatbots-assistants';
}

async function fetchGitHubAITools() {
  const since = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const res = await fetch(
    `https://api.github.com/search/repositories?q=topic:ai+created:>${since}&sort=stars&order=desc&per_page=8`,
    { headers: { 'User-Agent': 'AIExplore-AutoUpdater' } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return (data.items || []).map((repo) => ({
    name: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    tagline: (repo.description || 'Open-source AI project on GitHub').slice(0, 120),
    description: repo.description || `Open-source AI repository with ${repo.stargazers_count} stars on GitHub.`,
    category: inferCategory(`${repo.name} ${repo.description || ''}`),
    tags: ['open-source', 'github', ...(repo.topics || []).slice(0, 2)],
    pricing: 'Open Source',
    url: repo.homepage && repo.homepage.startsWith('http') ? repo.homepage : repo.html_url,
    logo: repo.owner?.avatar_url || '',
    rating: 4.5,
    votes: Math.min(999, Math.max(15, Math.floor((repo.stargazers_count || 50) / 10))),
    verified: false,
    featured: false,
    is_new: true,
    is_trending: true,
    date_added: new Date().toISOString().split('T')[0],
    bg_color: '#2563eb',
    status: AUTO_APPROVE ? 'approved' : 'pending',
  }));
}

async function fetchHuggingFaceSpaces() {
  try {
    const res = await fetch(
      'https://huggingface.co/api/spaces?sort=trendingScore&direction=-1&limit=6',
      { headers: { 'User-Agent': 'AIExplore-AutoUpdater' } }
    );
    if (!res.ok) return [];
    const spaces = await res.json();
    return (spaces || []).map((sp) => {
      const shortName = (sp.id || '').split('/').pop() || 'HF Space';
      return {
        name: shortName.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        tagline: `Trending AI Space on Hugging Face (${sp.likes || 0} likes)`,
        description: `Interactive AI demo & model hosted on Hugging Face Spaces by ${sp.author || 'community'}.`,
        category: inferCategory(`${sp.id} ${(sp.tags || []).join(' ')}`),
        tags: ['free', 'huggingface', 'demo'],
        pricing: 'Free',
        url: `https://huggingface.co/spaces/${sp.id}`,
        logo: 'https://huggingface.co/favicon.ico',
        rating: 4.6,
        votes: Math.min(999, Math.max(20, sp.likes || 25)),
        verified: true,
        featured: false,
        is_new: true,
        is_trending: true,
        date_added: new Date().toISOString().split('T')[0],
        bg_color: '#eab308',
        status: AUTO_APPROVE ? 'approved' : 'pending',
      };
    });
  } catch {
    return [];
  }
}

async function fetchLatestOpenRouterModels() {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/models');
    if (!res.ok) return [];
    const json = await res.json();
    const models = (json.data || [])
      .sort((a, b) => (b.created || 0) - (a.created || 0))
      .slice(0, 3);
    const monthLabel = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    return models.map((m) => ({
      date: monthLabel,
      tag: 'New Model',
      title: `Model Release: ${m.name}`,
      summary: `Context: ${((m.context_length || 0) / 1000).toFixed(0)}K tokens — ${(m.description || 'Newly tracked AI model on OpenRouter.').slice(0, 140)}`,
      url: `https://openrouter.ai/models/${m.id}`,
    }));
  } catch {
    return [];
  }
}

async function fetchHackerNewsAINews() {
  const res = await fetch(
    'https://hn.algolia.com/api/v1/search_by_date?query=AI%20LLM&tags=story&hitsPerPage=6'
  );
  if (!res.ok) return [];
  const data = await res.json();
  const monthLabel = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  return (data.hits || [])
    .filter((h) => h.title && h.url)
    .slice(0, 4)
    .map((hit) => ({
      date: monthLabel,
      tag: 'AI News',
      title: hit.title,
      summary: `Trending on Hacker News (${hit.points || 0} points) — ${hit.url}`,
      url: hit.url,
    }));
}

async function expireOldNewBadges() {
  const cutoff = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  await supabase
    .from('tools')
    .update({ is_new: false })
    .lt('date_added', cutoff)
    .eq('is_new', true);
}

async function run() {
  console.log('Syncing daily AI market data (GitHub, Hugging Face, OpenRouter, Hacker News)...');

  await expireOldNewBadges();

  const [ghTools, hfTools, modelNews, hnNews] = await Promise.all([
    fetchGitHubAITools(),
    fetchHuggingFaceSpaces(),
    fetchLatestOpenRouterModels(),
    fetchHackerNewsAINews(),
  ]);

  const combinedTools = [...ghTools, ...hfTools];
  const combinedNews = [...modelNews, ...hnNews];

  if (combinedTools.length > 0) {
    const { error } = await supabase
      .from('tools')
      .upsert(combinedTools, { onConflict: 'url', ignoreDuplicates: true });
    if (error) console.error('Tools upsert error:', error.message);
    else console.log(`Synced ${combinedTools.length} market AI tools (status: ${AUTO_APPROVE ? 'approved' : 'pending'}).`);
  }

  if (combinedNews.length > 0) {
    const { error } = await supabase
      .from('ai_news')
      .upsert(combinedNews, { onConflict: 'title', ignoreDuplicates: true });
    if (error) console.error('News upsert error:', error.message);
    else console.log(`Synced ${combinedNews.length} AI news & model releases.`);
  }
}

run();
