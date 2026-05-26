'use client';

export default function Template3({ data }: { data: any }) {
  return (
    <div style={{ fontFamily: "'Fira Code', 'Courier New', monospace", background: '#1a1a2e', color: '#0f0', padding: '2rem', borderRadius: '16px', border: '1px solid #0f0', boxShadow: '0 0 20px rgba(0,255,0,0.1)' }}>
      <div style={{ textAlign: 'center', borderBottom: '1px solid #0f0', paddingBottom: '1rem' }}>
        <h1 style={{ fontSize: '2rem' }}>{data.fullName || 'الاسم الكامل'}</h1>
        <p>{data.title || 'المسمى الوظيفي'}</p>
        <div>{data.email} | {data.phone} | {data.location}</div>
      </div>
      {data.summary && <div style={{ margin: '1rem 0' }}>> {data.summary}</div>}
      <div><strong>> المهارات</strong><br/>{data.skills?.join(' • ')}</div>
      <div><strong>> الخبرات</strong><br/>{data.experiences?.map((exp: any, i: number) => <div key={i}>- {exp.title} @ {exp.company} ({exp.startDate}-{exp.endDate})<br/>{exp.description}</div>)}</div>
      <div><strong>> التعليم</strong><br/>{data.education?.map((edu: any, i: number) => <div key={i}>- {edu.degree}, {edu.institution} ({edu.year})</div>)}</div>
      <div><strong>> المشاريع</strong><br/>{data.projects?.map((proj: any, i: number) => <div key={i}>- {proj.name}: {proj.description}</div>)}</div>
    </div>
  );
}
