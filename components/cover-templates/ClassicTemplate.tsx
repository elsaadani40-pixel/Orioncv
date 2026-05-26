import { FiMail, FiPhone } from 'react-icons/fi';

export default function ClassicTemplate({ data }: { data: any }) {
  // استخدم تاريخ الإنشاء من قاعدة البيانات إن وُجد، وإلا استخدم التاريخ الحالي مع منع تحذير Hydration
  const displayDate = data.created_at
    ? new Date(data.created_at).toLocaleDateString('ar-EG')
    : new Date().toLocaleDateString('ar-EG');

  return (
    <div style={{ fontFamily: 'Georgia, serif', lineHeight: 1.6, padding: '2rem', maxWidth: '700px', margin: '0 auto', background: '#fff', color: '#1a202c' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '2px solid #2c3e50', paddingBottom: '1rem' }}>
        <h1 style={{ fontSize: '1.8rem', margin: 0, color: '#2c3e50' }}>{data.fullName || 'الاسم الكامل'}</h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', fontSize: '0.9rem', color: '#4a5568', marginTop: '0.5rem' }}>
          {data.email && <span><FiMail className="inline ml-1" /> {data.email}</span>}
          {data.phone && <span><FiPhone className="inline ml-1" /> {data.phone}</span>}
        </div>
      </div>
      <div style={{ marginBottom: '1.5rem' }}>
        <p suppressHydrationWarning><strong>التاريخ:</strong> {displayDate}</p>
        <p><strong>إلى:</strong> لجنة التوظيف<br />{data.companyName || 'شركة ...'}</p>
        <p><strong>الموضوع:</strong> التقديم لوظيفة {data.jobTitle || '......'}</p>
      </div>
      <p>السلام عليكم ورحمة الله وبركاته،</p>
      <p>بالإشارة إلى إعلانكم عن وظيفة <strong>{data.jobTitle || '......'}</strong>، يسعدني التقدم لهذا المنصب. أمتلك خبرة في {data.skills?.join('، ') || 'مجال عملي'}.</p>
      {data.relevantExperience && <div style={{ background: '#f8f9fa', padding: '1rem', margin: '1rem 0', borderRadius: '8px' }}><strong>خبرات سابقة:</strong><p>{data.relevantExperience}</p></div>}
      {data.customMessage && <p>{data.customMessage}</p>}
      <p>وتفضلوا بقبول فائق الاحترام،</p>
      <p><strong>{data.fullName || 'الاسم الكامل'}</strong></p>
    </div>
  );
}
