'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client'; // استيراد كائن العميل الموحد مباشرة
import { CareerService, CareerMap } from '@/lib/core/product/career/engine';
import { FiBriefcase, FiBookOpen, FiAlertCircle, FiArrowLeft, FiStar, FiRefreshCw } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';

export default function CareerMapPage() {
  const [user, setUser] = useState<any>(null);
  const [careerMap, setCareerMap] = useState<CareerMap | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        setUser(data.user);
        await loadCareerMap(data.user.id);
      } else {
        setLoading(false);
      }
    });
  }, []);

  const loadCareerMap = async (userId: string) => {
    setLoading(true);
    const map = await CareerService.getCareerMap(userId);
    setCareerMap(map);
    setLoading(false);
  };

  const handleRefresh = async () => {
    if (!user) return;
    setRefreshing(true);
    toast.loading('جاري تحليل وتحديث خطتك المهنية...');
    
    const { data: lastAnalysis } = await supabase
      .from('cv_analyses')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (lastAnalysis) {
      const skills = lastAnalysis.extracted_skills?.map((s: any) => s.name) || [];
      const missing = lastAnalysis.missing_skills || [];
      await CareerService.refreshFromAnalysis(
        user.id, 
        lastAnalysis.id, 
        skills, 
        missing, 
        lastAnalysis.ats_score, 
        lastAnalysis.match_score
      );
      toast.dismiss();
      toast.success('تم تحديث خطتك المهنية بنجاح حياً');
      await loadCareerMap(user.id);
    } else {
      toast.dismiss();
      toast.error('لم نجد تحليلات سابقة. يرجى التوجه لـ "تحليل CV" وتحليل سيرتك الذاتية أولاً.');
    }
    setRefreshing(false);
  };

  if (loading) return <div className="flex justify-center items-center h-screen bg-black text-zinc-400">جاري تحميل خريطتك المهنية...</div>;
  if (!user) return <div className="text-center py-20 bg-black text-zinc-400">الرجاء تسجيل الدخول لعرض خطتك المهنية</div>;

  const defaultJobs = ['Frontend Developer', 'Full Stack Engineer', 'Software Engineer'];
  const defaultCourses = ['React Advanced', 'TypeScript Mastery', 'System Design'];
  const defaultGaps = ['Cloud Computing', 'Communication', 'Testing'];

  return (
    <div className="min-h-screen bg-black text-zinc-100 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10 flex-wrap gap-4 border-b border-white/[0.04] pb-6">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white">🚀 خطتك المهنية الشخصية</h1>
            <p className="text-zinc-500 mt-1">توصيات مخصصة وحصرية مبنية بالكامل على تحليل ذكاء مهاراتك الحالي وسوق العمل</p>
          </motion.div>
          <button 
            onClick={handleRefresh} 
            disabled={refreshing} 
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.06] bg-zinc-900 text-zinc-300 hover:bg-zinc-800 transition"
          >
            <FiRefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin text-primary-500' : ''}`} /> تحديث الخريطة المهنية
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card text-right flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <FiBriefcase className="h-6 w-6 text-primary-500" />
                <h2 className="text-xl font-bold text-white">وظائف تناسبك</h2>
              </div>
              <ul className="space-y-3">
                {(careerMap?.recommendedJobs || defaultJobs).map((job, idx) => (
                  <li key={idx} className="flex items-center justify-between p-3.5 bg-black border border-white/[0.06] rounded-xl">
                    <span className="font-semibold text-zinc-300">{job}</span>
                    <FiArrowLeft className="text-zinc-500" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 text-xs text-zinc-500">✨ هذه الوظائف تتطابق بنسب مرتفعة مع مهاراتك الحالية</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card text-right flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <FiBookOpen className="h-6 w-6 text-primary-500" />
                <h2 className="text-xl font-bold text-white">مسارك التعليمي</h2>
              </div>
              <ul className="space-y-3">
                {(careerMap?.recommendedCourses || defaultCourses).map((course, idx) => (
                  <li key={idx} className="flex items-center justify-between p-3.5 bg-black border border-white/[0.06] rounded-xl">
                    <span className="font-semibold text-zinc-300">{course}</span>
                    <FiStar className="text-primary-500 fill-primary-500" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 text-xs text-zinc-500">🎓 أكمل هذه الدورات لسد الثغرات ورفع قيمة ساعتك السوقية</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card text-right flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <FiAlertCircle className="h-6 w-6 text-primary-500" />
                <h2 className="text-xl font-bold text-white">مهارات مطلوبة للتطوير</h2>
              </div>
              <ul className="space-y-3">
                {(careerMap?.skillGaps || defaultGaps).map((skill, idx) => (
                  <li key={idx} className="flex items-center justify-between p-3.5 bg-primary-500/5 border border-primary-500/10 rounded-xl">
                    <span className="font-semibold text-primary-500">{skill}</span>
                    <span className="text-xs bg-primary-500/10 text-primary-500 px-2 py-0.5 rounded-md">مطلوب للـ ATS</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <Link href="/dashboard" className="text-primary-500 text-sm font-semibold hover:text-primary-600 flex items-center gap-1.5 justify-start">
                حلل سيرتك الذاتية مجدداً بمحركنا المطور &larr;
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
