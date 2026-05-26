import { FiMail, FiPhone } from 'react-icons/fi';

export default function MinimalTemplate({ data }: { data: any }) {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.5, padding: '2rem', maxWidth: '700px', margin: '0 auto', background: '#f9fafb', color: '#111827', border: '1px solid #e5e7eb', borderRadius: '16px' }} dir="rtl">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>{data.fullName || 'الاسم الكامل'}</h1>
        <div style={{ fontSize: '0.8rem', color: '#4b5563' }}>{data.email} | {data.phone}</div>
      </div>
      <div style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
        <p><strong>إلى:</strong> {data.companyName || 'شركة ...'}</p>
        <p><strong>وظيفة:</strong> {data.jobTitle || '......'}</p>
      </div>
      <p>السلام عليكم،</p>
      {/* تصحيح الخطأ الإملائي وعلامة التنصيص المفقودة هنا */}
      <p>أنا {data.fullName}، أتقدم لهذه الوظيفة لأن خبرتي في {data.skills?.join(', ') || 'مجالي'} تتناسب مع متطلباتكم.</p>
      {data.relevantExperience && <p><strong>نبذة عن خبرتي:</strong> {data.relevantExperience}</p>}
      {data.customMessage && <p>{data.customMessage}</p>}
      <p>مع جزيل الشكر،<br/>{data.fullName}</p>
    </div>
  );
}
