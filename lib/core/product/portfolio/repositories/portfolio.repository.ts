import { supabase } from '@/lib/supabase/client'; // استيراد كائن العميل الموحد مباشرة

export class PortfolioRepository {
  static async findByUserId(userId: string): Promise<any | null> {
    const { data, error } = await supabase
      .from('user_portfolios')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (error || !data) return null;
    return data;
  }

  static async findBySlug(slug: string): Promise<any | null> {
    const { data, error } = await supabase
      .from('user_portfolios')
      .select('*')
      .eq('slug', slug)
      .single();
    if (error || !data) return null;
    return data;
  }

  static async findById(id: string): Promise<any | null> {
    const { data, error } = await supabase
      .from('user_portfolios')
      .select('*')
      .eq('id', id)
      .single();
    if (error || !data) return null;
    return data;
  }

  static async create(portfolio: any): Promise<any> {
    const { data, error } = await supabase
      .from('user_portfolios')
      .insert(portfolio)
      .select()
      .single();
    if (error) throw new Error(`Failed to create portfolio: ${error.message}`);
    return data;
  }

  static async update(id: string, updates: any): Promise<any> {
    const { data, error } = await supabase
      .from('user_portfolios')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(`Failed to update portfolio: ${error.message}`);
    return data;
  }

  static async getContent(portfolioId: string): Promise<any> {
    const { data, error } = await supabase
      .from('portfolio_content')
      .select('section, content')
      .eq('portfolio_id', portfolioId);
      
    if (error) throw new Error(`Failed to get content: ${error.message}`);
    
    const contentMap: any = {
      hero: { name: 'اسمك الكريم', title: 'مطور برمجيات / رائد أعمال', bio: 'اكتب نبذة مهنية سريعة عنك هنا...' },
      about: { text: ' Tell your story...' },
      skills: { skills: [] },
      experience: [],
      projects: [],
      contact: { email: '' },
    };

    data?.forEach(row => { 
      contentMap[row.section] = row.content; 
    });
    
    return contentMap;
  }

  static async upsertContent(portfolioId: string, section: string, content: any): Promise<void> {
    const { error } = await supabase
      .from('portfolio_content')
      .upsert({ portfolio_id: portfolioId, section, content }, { onConflict: 'portfolio_id,section' });
    if (error) throw new Error(`Failed to save content: ${error.message}`);
  }
}
