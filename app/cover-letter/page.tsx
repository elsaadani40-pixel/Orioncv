'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import toast, { Toaster } from 'react-hot-toast';
import { FiSave, FiEye, FiEyeOff, FiPlus, FiTrash2, FiChevronLeft } from 'react-icons/fi';
import ClassicTemplate from '@/components/cover-templates/ClassicTemplate';
import ModernTemplate from '@/components/cover-templates/ModernTemplate';
import MinimalTemplate from '@/components/cover-templates/MinimalTemplate';
import { saveCoverLetter } from '@/app/actions/saveCoverLetter';

const templatesList = [
  { id: 1, name: 'كلاسيكي عريق', description: 'مناسب للوظائف الأكاديمية والشركات التقليدية', component: ClassicTemplate, previewBg: '#18181b' },
  { id: 2, name: 'عصري جريء', description: 'حديث بألوان وتصميم عصري مميز', component: ModernTemplate, previewBg: '#FF5E59' },
  { id: 3, name: 'بسيط ميني مال', description: 'تصميم نظيف ومرتب يركز على المحتوى', component: MinimalTemplate, previewBg: '#e4e4e7' },
];

export default function CoverLetterPage() {
  const [user, setUser] = useState<any>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [previewMode, setPreviewMode] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', companyName: '', jobTitle: '',
    skills: [] as string[], relevantExperience: '', customMessage: ''
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };
  const removeSkill = (s: string) => setFormData({ ...formData, skills: formData.skills.filter(sk => sk !== s) });

  const handleSave = async () => {
    if (!user) { toast.error('⚠️ يرجى تسجيل الدخول أولاً'); return; }
    if (!formData.fullName.trim()) { toast.error('الاسم الكامل مطلوب'); return; }
    if (!selectedTemplate) { toast.error('الرجاء اختيار قالب أولاً'); return; }
    setSaving(true);
    const toastId = toast.loading('جاري حفظ الخطاب...');
    try {
      const result = await saveCoverLetter({ ...formData, templateId: selectedTemplate });
      if (!result.success) throw new Error(result.error);
      const link = `${window.location.origin}/share-cover/${result.slug}`;
      setShareLink(link);
      toast.success('تم الحفظ بنجاح!');
    } catch (err: any) { toast.error(err.message); }
    finally { toast.dismiss(toastId); setSaving(false); }
  };

  const CurrentTemplate = selectedTemplate ? templatesList.find(t => t.id === selectedTemplate)?.component : null;
  if (!selectedTemplate) {
    return (
      <div className="min-h-screen bg-black text-zinc-100 py-16 px-4" dir="rtl">
        <Toaster position="top-center" />
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold font-heading text-white">اختر قالب الخطاب التعريفي</h1>
          <p className="text-zinc-500 mt-2">تصاميم مدروسة لتجذب انتباه مدراء التوظيف من الوهلة الأولى</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {templatesList.map(tpl => (
              <div key={tpl.id} onClick={() => setSelectedTemplate(tpl.id)} className="group glass-card text-right cursor-pointer">
                <div className="h-32 rounded-xl mb-4 transition-transform group-hover:scale-[1.02] duration-300" style={{ backgroundColor: tpl.previewBg }}></div>
                <h3 className="text-xl font-bold text-white">{tpl.name}</h3>
                <p className="text-zinc-400 text-sm mt-1">{tpl.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100 py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8 border-b border-white/[0.04] pb-5">
          <button onClick={() => { setSelectedTemplate(null); setShareLink(null); }} className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.06] bg-zinc-900 text-zinc-300 hover:bg-zinc-800 transition">
            <FiChevronLeft className="rotate-180" /> العودة للقوالب
          </button>
          <div className="flex gap-3">
            <button onClick={() => setPreviewMode(!previewMode)} className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.06] bg-zinc-900 text-zinc-300 hover:bg-zinc-800 transition">
              {previewMode ? <FiEyeOff /> : <FiEye />} {previewMode ? 'إخفاء المعاينة' : 'عرض المعاينة'}
            </button>
            <button onClick={handleSave} disabled={saving} className="bg-primary-500 hover:bg-primary-600 text-white flex items-center gap-1.5 rounded-full px-6 py-2 shadow-lg transition">
              <FiSave /> {saving ? 'جاري الحفظ...' : 'حفظ ونشر'}
            </button>
          </div>
        </div>
        {shareLink && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl flex justify-between items-center gap-4">
            <span className="text-green-400 text-sm truncate">رابط مشاركة الخطاب: {shareLink}</span>
            <button onClick={() => { navigator.clipboard.writeText(shareLink); toast.success('تم نسخ الرابط'); }} className="text-green-400 text-sm font-semibold">نسخ الرابط</button>
          </div>
        )}
        <div className={`grid ${previewMode ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'} gap-8 items-start`}>
          <div className="glass-card space-y-6">
            <h2 className="text-xl font-bold text-white border-r-4 border-primary-500 pr-3">بيانات الخطاب</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="الاسم الكامل" value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} className="input-modern" />
              <input type="email" placeholder="البريد الإلكتروني" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="input-modern" />
              <input type="tel" placeholder="رقم الهاتف" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="input-modern" />
              <input type="text" placeholder="اسم الشركة الموجه لها" value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} className="input-modern" />
              <input type="text" placeholder="المسمى الوظيفي المستهدف" value={formData.jobTitle} onChange={e => setFormData({ ...formData, jobTitle: e.target.value })} className="input-modern" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">المهارات والقدرات ذات الصلة</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.skills.map(s => (
                  <span key={s} className="bg-zinc-900 border border-white/[0.06] text-zinc-300 px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
                    {s} <FiTrash2 onClick={() => removeSkill(s)} className="text-red-500 cursor-pointer" />
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={e => e.key === 'Enter' && addSkill()} placeholder="مثال: React, إدارة الوقت..." className="input-modern flex-1" />
                <button onClick={addSkill} className="bg-primary-500 hover:bg-primary-600 px-5 rounded-xl text-white font-semibold">إضافة</button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">الخبرات العملية المؤهلة</label>
              <textarea rows={4} value={formData.relevantExperience} onChange={e => setFormData({ ...formData, relevantExperience: e.target.value })} className="input-modern" placeholder="اكتب نبذة مختصرة عن إنجازاتك وخبراتك السابقة..." />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">رسالة خاصة للشركة (اختياري)</label>
              <textarea rows={5} value={formData.customMessage} onChange={e => setFormData({ ...formData, customMessage: e.target.value })} className="input-modern" placeholder="أضف أي تفاصيل مخصصة أخرى ترغب في ذكرها..." />
            </div>
          </div>
          {previewMode && CurrentTemplate && (
            <div className="flex justify-center bg-zinc-950 p-8 rounded-2xl border border-white/[0.04]">
              <div style={{ width: '595px', minHeight: '842px', padding: '40px', background: '#fff', color: '#18181b', borderRadius: '4px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}>
                <CurrentTemplate data={formData} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
