import { createClient } from '@supabase/supabase-js';
import { tools } from '../src/data/tools.js';
import { aiNews } from '../src/data/curated.js';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.');
  process.exit(1);
}

const supabase = createClient(url, key);

async function seed() {
  console.log(`Seeding ${tools.length} AI tools...`);

  const toolRows = tools.map((t) => ({
    name: t.name,
    tagline: t.tagline,
    description: t.description,
    category: t.category,
    tags: t.tags,
    pricing: t.pricing,
    url: t.url,
    logo: t.logo || '',
    rating: t.rating,
    votes: t.votes,
    verified: t.verified,
    featured: t.featured,
    is_new: t.isNew,
    is_trending: t.isTrending,
    date_added: t.dateAdded,
    bg_color: t.bgColor,
    status: 'approved',
  }));

  const { error: toolsErr } = await supabase
    .from('tools')
    .upsert(toolRows, { onConflict: 'url' });

  if (toolsErr) {
    console.error('Error seeding tools:', toolsErr.message);
    process.exit(1);
  }

  console.log(`Seeding ${aiNews.length} AI news items...`);
  const newsRows = aiNews.map((n) => ({
    date: n.date,
    tag: n.tag,
    title: n.title,
    summary: n.summary,
  }));

  const { error: newsErr } = await supabase
    .from('ai_news')
    .upsert(newsRows, { onConflict: 'title' });

  if (newsErr) {
    console.error('Error seeding ai_news:', newsErr.message);
    process.exit(1);
  }

  console.log('Seed completed successfully!');
}

seed();
