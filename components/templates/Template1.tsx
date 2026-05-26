'use client';

interface TemplateProps {
  data: any;
}

export default function Template1({ data }: TemplateProps) {
  return (
    <div style={{ 
      fontFamily: "'Poppins', 'Segoe UI', sans-serif", 
      background: 'linear-gradient(135deg, #0a0f1e 0%, #0f2027 100%)', 
      padding: '2rem', 
      borderRadius: '24px',
      color: '#e0e0e0',
      boxShadow: '0 25px 45px rgba(0,0,0,0.3), 0 0 20px rgba(0,200,255,0.1)'
    }}>
      {/* رأس بخطوط نيون */}
      <div style={{ textAlign: 'center', borderBottom: '2px solid #0cf', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
        <h1 style={{ 
          fontSize: '2.8rem', 
          margin: 0, 
          background: 'linear-gradient(135deg, #0cf, #f0f)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px'
        }}>
          {data.fullName || 'الاسم الكامل'}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#0cf', marginTop: '0.5rem' }}>{data.title || 'المسمى الوظيفي'}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          {data.email && <span>📧 {data.email}</span>}
          {data.phone && <span>📞 {data.phone}</span>}
          {data.location && <span>📍 {data.location}</span>}
        </div>
      </div>

      {/* شبكة من عمودين للجسم الرئيسي */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* العمود الأيسر */}
        <div>
          {data.summary && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#0cf', borderRight: '3px solid #0cf', paddingRight: '0.5rem' }}>الملخص</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{data.summary}</p>
            </div>
          )}
          {data.skills?.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#0cf', borderRight: '3px solid #0cf', paddingRight: '0.5rem' }}>المهارات التقنية</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {data.skills.map((skill: string, i: number) => (
                  <span key={i} style={{ background: 'rgba(0,200,255,0.15)', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem' }}>{skill}</span>
                ))}
              </div>
            </div>
          )}
          {data.education?.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#0cf', borderRight: '3px solid #0cf', paddingRight: '0.5rem' }}>التعليم</h3>
              {data.education.map((edu: any, i: number) => (
                <div key={i} style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontWeight: 'bold' }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.85rem', color: '#aaa' }}>{edu.institution}</div>
                  <div style={{ fontSize: '0.8rem', color: '#0cf' }}>{edu.year}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* العمود الأيمن */}
        <div>
          {data.experiences?.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#0cf', borderRight: '3px solid #0cf', paddingRight: '0.5rem' }}>الخبرات المهنية</h3>
              {data.experiences.map((exp: any, i: number) => (
                <div key={i} style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '1rem' }}>{exp.title}</strong>
                    <span style={{ fontSize: '0.8rem', color: '#0cf' }}>{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#aaa' }}>{exp.company}</div>
                  <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', lineHeight: 1.4 }}>{exp.description}</p>
                </div>
              ))}
            </div>
          )}
          {data.projects?.length > 0 && (
            <div>
              <h3 style={{ color: '#0cf', borderRight: '3px solid #0cf', paddingRight: '0.5rem' }}>المشاريز</h3>
              {data.projects.map((proj: any, i: number) => (
                <div key={i} style={{ marginBottom: '0.75rem' }}>
                  <strong>{proj.name}</strong>
                  <p style={{ fontSize: '0.85rem', margin: '0.25rem 0' }}>{proj.description}</p>
                  {proj.link && <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: '#0cf' }}>🔗 رابط المشروع</a>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
