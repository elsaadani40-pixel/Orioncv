'use client';

export default function Template5({ data }: { data: any }) {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#ffffff', padding: '2rem', maxWidth: '800px', margin: '0 auto', boxShadow: '0 5px 25px rgba(0,0,0,0.05)' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0, color: '#2c3e50' }}>{data.fullName || 'الاسم الكامل'}</h1>
        <p style={{ color: '#3498db', fontWeight: 500 }}>{data.title || 'المسمى الوظيفي'}</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', color: '#7f8c8d' }}>{data.email && <span>{data.email}</span>}{data.phone && <span>{data.phone}</span>}{data.location && <span>{data.location}</span>}</div>
      </div>
      {data.summary && <div style={{ marginBottom: '1.5rem' }}><p>{data.summary}</p></div>}
      <div style={{ borderTop: '1px solid #ecf0f1', paddingTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div>{data.skills?.length > 0 && <><h3 style={{ fontSize: '1rem' }}>المهارات</h3><div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>{data.skills.map((s: string, i: number) => <span key={i} style={{ background: '#ecf0f1', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>{s}</span>)}</div></>}{data.education?.length > 0 && <><h3 style={{ fontSize: '1rem' }}>التعليم</h3>{data.education.map((edu: any, i: number) => <div key={i}><strong>{edu.degree}</strong><br/>{edu.institution}<br/>{edu.year}</div>)}</>}</div>
        <div>{data.experiences?.length > 0 && <><h3 style={{ fontSize: '1rem' }}>الخبرات</h3>{data.experiences.map((exp: any, i: number) => <div key={i} style={{ marginBottom: '1rem' }}><strong>{exp.title}</strong> - {exp.company}<br/><span style={{ fontSize: '0.8rem' }}>{exp.startDate} إلى {exp.endDate}</span><p style={{ fontSize: '0.9rem' }}>{exp.description}</p></div>)}</>}</div>
      </div>
    </div>
  );
}
