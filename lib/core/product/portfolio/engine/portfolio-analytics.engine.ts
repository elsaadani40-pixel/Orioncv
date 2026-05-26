import { createSupabaseServer } from '@/lib/supabase/server';

export class PortfolioAnalyticsEngine {
  static async trackView(slug: string, visitorId?: string): Promise<void> {
    try {
      const supabase = await createSupabaseServer();
      const { error } = await supabase.rpc('increment_portfolio_views', { p_slug: slug });
      if (error) console.error('Analytics error:', error.message);
    } catch (err) {
      console.error('Analytics execution failed:', err);
    }
  }

  static async getStats(slug: string): Promise<{ views: number; unique: number }> {
    try {
      const supabase = await createSupabaseServer();
      const { data, error } = await supabase
        .from('portfolio_analytics')
        .select('page_views, unique_visitors')
        .eq('portfolio_slug', slug)
        .maybeSingle();
      if (error || !data) return { views: 0, unique: 0 };
      return { views: data.page_views || 0, unique: data.unique_visitors || 0 };
    } catch {
      return { views: 0, unique: 0 };
    }
  }
}
