import { FiMail, FiPhone } from 'react-icons/fi';

export default function ModernTemplate({ data }: { data: any }) {
  const displayDate = data.created_at
    ? new Date(data.created_at).toLocaleDateString('ar-EG')
    : new Date().toLocaleDateString('ar-EG');

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: 1.5, padding: '2rem', maxWidth: '700px', margin: '0 auto', background: '#fff', borderTop: '5px solid #FF5E59', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <div style={{ background: '#FF5E59', color: '#fff', padding: '1rem', margin: '-2rem -2rem 1.5rem -2rem', borderRadius: '0 0 20px 20px', textAlign: 'center' }}>
        <h1 style={{ margin: 0 }}>{data.fullName || 'الاسم الكامل'}</h1>
        <div style={{ fontSize: '0.9rem' }}>{data.email} | {data.phone}</div>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <p suppressHydrationWarning><strong>التاريخ:</strong> {displayDate}</p>
        <p><strong>إلى:</strong> {data.companyName || '[اسم الشركة]'}</p>
        <p><strong>الموضوع:</strong> طلب وظيفة {data.jobTitle || '......'}</p>
      </div>
      <p>عزيزي فريق التوظيف،</p>
      <p>أكتب إليكم للتعبير عن اهتمامي بوظيفة <strong>{data.jobTitle}</strong>. أمتلك المهارات التالية: {data.skills?.join(' • ') || '......'}.</p>
      {data.relevantExperience && <div style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '12px', margin: '1rem 0' }}>{data.relevantExperience}</div>}
      {data.customMessage && <p>{data.customMessage}</p>}
      <p>شكراً لوقتكم،</p>
      <p>{data.fullName}</p>
    </div>
  );
}
