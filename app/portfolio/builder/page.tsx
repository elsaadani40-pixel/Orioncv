'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client'; // استيراد كائن العميل الموحد مباشرة
import { PortfolioService } from '@/lib/core/product/portfolio/services/portfolio.service';
import toast, { Toaster } from 'react-hot-toast';
import { FiSave, FiGlobe, FiBriefcase, FiUser, FiSliders, FiFileText, FiPhone } from 'react-icons/fi';

export default function PortfolioBuilderPage() {
  const [user, setUser] = useState<any>(null);
  const [portfolio, setPortfolio] = useState<any>(null);
  const [content, setContent] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        setUser(data.user);
        await loadPortfolio(data.user.id);
      } else {
        setLoading(false);
      }
    });
  }, []);

  const loadPortfolio = async (userId: string) => {
    setLoading(true);
    const port = await PortfolioService.getPortfolio(userId);
    setPortfolio(port);
    const res = await fetch(`/api/portfolio/content?portfolioId=${port.id}`);
    const data = await res.json();
    setContent(data.content || {});
    setLoading(false);
  };

  const updateField = (section: string, field: string, value: any) => {
    setContent((prev: any) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const saveAll = async () => {
    setSaving(true);
    const toastId = toast.loading('جاري حفظ الإعدادات على السيرفر...');
    try {
      for (const [section, data] of Object.entries(content)) {
        await fetch('/api/portfolio/content', {
          method: 'POST',
          body: JSON.stringify({ portfolioId: portfolio.id, section, content: data }),
          headers: { 'Content-Type': 'application/json' },
        });
      }
      toast.success('تم حفظ التغييرات بنجاح');
    } catch {
      toast.error('حدث خطأ أثناء محاولة الحفظ');
    } finally {
      toast.dismiss(toastId);
      setSaving(false);
    }
  };

  const publishSite = async () => {
    const toastId = toast.loading('جاري نشر موقعك الشخصي وإطلاقه على الإنترنت...');
    try {
      const res = await fetch('/api/portfolio/publish', { 
        method: 'POST', 
        body: JSON.stringify({ portfolioId: portfolio.id }) 
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`تهانينا! تم نشر موقعك الشخصي بنجاح`);
      window.open(data.url, '_blank');
    } catch (err: any) {
      toast.error(err.message || 'فشلت عملية النشر');
    } finally {
      toast.dismiss(toastId);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-black text-zinc-400">جاري تحميل أداة بناء الموقع...</div>;
  if (!user) return <div className="min-h-screen flex items-center justify-center bg-black text-zinc-400">الرجاء تسجيل الدخول أولاً</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4" dir="rtl">
      <Toaster />
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">منشئ الموقع الشخصي</h1>
          <div className="flex gap-3">
            <button onClick={saveAll} disabled={saving} className="bg-primary text-white px-4 py-2 rounded-full">💾 حفظ</button>
            <button onClick={publishSite} className="bg-green-500 text-white px-4 py-2 rounded-full">🌐 نشر الموقع</button>
          </div>
        </div>
        <div className="flex gap-6">
          <aside className="w-48 bg-white rounded-xl shadow p-4 space-y-2">
            {[
              { id: 'hero', icon: FiSliders, label: '🏠 الرئيسية' },
              { id: 'about', icon: FiUser, label: '👤 عني' },
              { id: 'skills', icon: FiSliders, label: '⚙️ المهارات' },
              { id: 'experience', icon: FiBriefcase, label: '💼 الخبرات' },
              { id: 'projects', icon: FiFileText, label: '📁 المشاريع' },
              { id: 'contact', icon: FiPhone, label: '📞 تواصل' }
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full text-right px-3 py-2 rounded-lg ${activeTab === tab.id ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100'}`}>
                {tab.label}
              </button>
            ))}
          </aside>
          <div className="flex-1 bg-white rounded-xl shadow p-6">
            {activeTab === 'hero' && (
              <div className="space-y-4">
                <input type="text" placeholder="الاسم" value={content.hero?.name || ''} onChange={e => updateField('hero', 'name', e.target.value)} className="w-full p-3 border rounded-lg" />
                <input type="text" placeholder="المسمى الوظيفي" value={content.hero?.title || ''} onChange={e => updateField('hero', 'title', e.target.value)} className="w-full p-3 border rounded-lg" />
                <textarea placeholder="نبذة" rows={4} value={content.hero?.bio || ''} onChange={e => updateField('hero', 'bio', e.target.value)} className="w-full p-3 border rounded-lg" />
              </div>
            )}
            {activeTab === 'skills' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(content.skills?.skills || []).map((s: string, i: number) => (
                    <span key={i} className="bg-gray-100 px-3 py-1 rounded-full">{s} <button onClick={() => updateField('skills', 'skills', (content.skills?.skills || []).filter((_: any, idx: number) => idx !== i))} className="ml-1 text-red-500">x</button></span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input id="newSkill" placeholder="أضف مهارة" className="flex-1 p-3 border rounded-lg" />
                  <button onClick={() => {
                    const input = document.getElementById('newSkill') as HTMLInputElement;
                    if (input.value) {
                      updateField('skills', 'skills', [...(content.skills?.skills || []), input.value]);
                      input.value = '';
                    }
                  }} className="bg-primary text-white px-4 rounded-lg">إضافة</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
