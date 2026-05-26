'use client';

export default function Template2({ data }: { data: any }) {
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: '1px solid #eee' }}>
      <div style={{ textAlign: 'center', borderBottom: '2px solid #2c3e50', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.2rem', margin: 0, color: '#2c3e50' }}>{data.fullName || 'الاسم الكامل'}</h1>
        <p style={{ fontSize: '1rem', color: '#7f8c8d', marginTop: '0.25rem' }}>{data.title || 'المسمى الوظيفي'}</p>
        <div style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {data.email && <span>{data.email}</span>} {data.phone && <span>{data.phone}</span>} {data.location && <span>{data.location}</span>}
        </div>
      </div>
      {data.summary && <div style={{ marginBottom: '1rem' }}><p style={{ lineHeight: 1.5 }}>{data.summary}</p></div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div>{data.skills?.length > 0 && <><h3>المهارات</h3><ul>{data.skills.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></>}{data.education?.length > 0 && <><h3>التعليم</h3>{data.education.map((edu: any, i: number) => <div key={i}><strong>{edu.degree}</strong><br/>{edu.institution}<br/>{edu.year}</div>)}</>}</div>
        <div>{data.experiences?.length > 0 && <><h3>الخبرات</h3>{data.experiences.map((exp: any, i: number) => <div key={i} style={{ marginBottom: '1rem' }}><strong>{exp.title}</strong> في {exp.company}<br/>{exp.startDate} - {exp.endDate}<p>{exp.description}</p></div>)}</>}</div>
      </div>
    </div>
  );
}
