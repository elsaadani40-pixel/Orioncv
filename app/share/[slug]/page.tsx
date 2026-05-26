import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const Template1 = ({ data }: { data: any }) => (
  <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
    <div style={{ borderBottom: `3px solid #FF5E59`, paddingBottom: '10px', marginBottom: '20px' }}>
      <h1>{data.full_name || 'الاسم الكامل'}</h1>
      <p style={{ color: '#FF5E59' }}>{data.title || 'المسمى الوظيفي'}</p>
      <div>{data.email} | {data.phone} | {data.location}</div>
    </div>
    {data.summary && <><h3>الملخص</h3><p>{data.summary}</p></>}
    {data.skills?.length > 0 && <><h3>المهارات</h3><div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>{data.skills.map((s: string, i: number) => <span key={i} style={{ background: '#f1f5f9', padding: '4px 12px', borderRadius: '20px' }}>{s}</span>)}</div></>}
    {data.experiences?.map((exp: any) => <div key={exp.id}><strong>{exp.title}</strong> في {exp.company}<p>{exp.description}</p></div>)}
    {data.education?.map((edu: any) => <div key={edu.id}><strong>{edu.degree}</strong> - {edu.institution} ({edu.year})</div>)}
  </div>
);
const Template2 = ({ data }: { data: any }) => <div style={{ padding: '20px', background: '#f8f9fa' }}><h1>{data.full_name}</h1></div>;
const Template3 = ({ data }: { data: any }) => <div style={{ padding: '20px', background: '#1a1a2e', color: '#0f0' }}><h1>{data.full_name}</h1></div>;

const templates: Record<number, any> = { 1: Template1, 2: Template2, 3: Template3 };

export default async function SharedCVPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const { data: cv, error } = await supabase
    .from('user_cvs')
    .select('*')
    .eq('public_slug', slug)
    .single();

  if (error || !cv) {
    notFound();
  }

  const TemplateComponent = templates[cv.template_id || 1];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F9FAFB', padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ background: '#fff', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <TemplateComponent data={cv} />
        </div>
        <div className="text-center mt-4 text-gray-500 text-sm">
          Created with <a href="/" style={{ color: '#FF5E59' }}>Orion CV</a>
        </div>
      </div>
    </div>
  );
}
