'use client';

export default function Template4({ data }: { data: any }) {
  return (
    <div style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #fdfefe 0%, #f5f7fa 100%)', padding: '2rem', borderRadius: '48px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
      <div style={{ background: 'linear-gradient(135deg, #9b59b6, #e74c3c)', color: 'white', padding: '2rem', borderRadius: '32px', textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>{data.fullName || 'الاسم الكامل'}</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>{data.title || 'المسمى الوظيفي'}</p>
        <div>{data.email} | {data.phone} | {data.location}</div>
      </div>
      {data.summary && <div style={{ padding: '1rem', background: '#fff', borderRadius: '24px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', marginBottom: '1.5rem' }}><strong>الملخص التنفيذي</strong><p>{data.summary}</p></div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}><div>{data.skills?.length > 0 && <><strong>الكفاءات الأساسية</strong><ul>{data.skills.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></>}{data.education?.length > 0 && <><strong>المؤهلات العلمية</strong>{data.education.map((edu: any, i: number) => <div key={i}><strong>{edu.degree}</strong><br/>{edu.institution}<br/>{edu.year}</div>)}</>}</div><div>{data.experiences?.length > 0 && <><strong>المسيرة المهنية</strong>{data.experiences.map((exp: any, i: number) => <div key={i}><strong>{exp.title}</strong><br/>{exp.company} | {exp.startDate} - {exp.endDate}<p>{exp.description}</p></div>)}</>}{data.projects?.length > 0 && <><strong>المشاريز البارزة</strong>{data.projects.map((proj: any, i: number) => <div key={i}><strong>{proj.name}</strong><p>{proj.description}</p></div>)}</>}</div></div>
    </div>
  );
}
