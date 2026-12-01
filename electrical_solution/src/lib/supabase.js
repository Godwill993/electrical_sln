import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

export const isSupabaseConfigured = () => {
  if (!supabaseUrl || !supabaseKey || /placeholder|your-project-ref/i.test(`${supabaseUrl} ${supabaseKey}`)) {
    return false;
  }

  try {
    const url = new URL(supabaseUrl);
    const isHttps = url.protocol === 'https:';
    const isLocalDevelopmentUrl = import.meta.env.DEV &&
      url.protocol === 'http:' &&
      ['localhost', '127.0.0.1'].includes(url.hostname);

    return (isHttps || isLocalDevelopmentUrl) && supabaseKey.startsWith('sb_publishable_');
  } catch {
    return false;
  }
};

export const supabase = createClient(
  isSupabaseConfigured() ? supabaseUrl : 'https://placeholder-url.supabase.co',
  isSupabaseConfigured() ? supabaseKey : 'placeholder-key'
);

/**
 * Record item or page view for analytics
 */
export async function trackItemView(itemId, itemSlug) {
  if (!isSupabaseConfigured()) {
    // Store in localStorage for demo stats
    try {
      const views = JSON.parse(localStorage.getItem('es_item_views') || '{}');
      views[itemId] = (views[itemId] || 0) + 1;
      localStorage.setItem('es_item_views', JSON.stringify(views));
    } catch {
      // Ignore storage errors
    }
    return;
  }

  try {
    await supabase.from('item_views').insert({
      item_id: itemId,
      item_slug: itemSlug,
      user_agent: navigator.userAgent
    });
  } catch (err) {
    console.warn('Track view note:', err);
  }
}
