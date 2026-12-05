import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project-id')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Convert a snake_case DB row to our camelCase UI tool object.
 */
export function mapDbToolToUi(row) {
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    category: row.category,
    tags: row.tags || [],
    pricing: row.pricing || 'Freemium',
    url: row.url,
    logo: row.logo || '',
    rating: Number(row.rating ?? 4.5),
    votes: Number(row.votes ?? 0),
    verified: Boolean(row.verified),
    featured: Boolean(row.featured),
    isNew: Boolean(row.is_new),
    isTrending: Boolean(row.is_trending),
    dateAdded: row.date_added || new Date().toISOString().split('T')[0],
    bgColor: row.bg_color || '#2563eb',
    status: row.status || 'approved',
  };
}
