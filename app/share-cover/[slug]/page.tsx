import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import ClassicTemplate from '@/components/cover-templates/ClassicTemplate';
import ModernTemplate from '@/components/cover-templates/ModernTemplate';
import MinimalTemplate from '@/components/cover-templates/MinimalTemplate';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const templates: Record<number, any> = {
  1: ClassicTemplate,
  2: ModernTemplate,
  3: MinimalTemplate,
};

export default async function SharedCoverPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const { data: cover, error } = await supabase
    .from('cover_letters')
    .select('*')
    .eq('public_slug', slug)
    .single();

  if (error || !cover) {
    notFound();
  }

  const TemplateComponent = templates[cover.template_id || 1] || ClassicTemplate;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F9FAFB', padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <TemplateComponent data={cover} />
        <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem', color: '#9CA3AF' }}>
          Created with <a href="/" style={{ color: '#FF5E59' }}>Orion CV</a>
        </div>
      </div>
    </div>
  );
}
