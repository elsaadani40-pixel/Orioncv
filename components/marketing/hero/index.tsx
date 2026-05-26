'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '../shared/containers';
import { FadeUp } from '../animations';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-br from-orange-50/20 via-white to-white dark:from-zinc-950/20 dark:via-black dark:to-black">
      {/* Spotlight Glow */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 blur-[120px] rounded-full pointer-events-none" />

      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-right" dir="rtl">
          <FadeUp delay={0.05}>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-bold text-primary-500">
              أفضل منشئ سيرة ذاتية بالذكاء الاصطناعي
            </span>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 dark:text-white leading-tight font-heading">
              قصة نجاحك المهنية <br />
              <span className="text-primary-500">تبدأ بسيرة ذاتية احترافية.</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg md:text-xl leading-relaxed max-w-2xl">
              أنشئ سيرة ذاتية وخطاباً تعريقياً مذهلاً بمساعدة الذكاء الاصطناعي وقوالبنا المتطورة القابلة للتخصيص. ابهر مدراء التوظيف واحصل على وظيفة أحلامك في دقائق.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/cv-builder" className="bg-primary-500 hover:bg-primary-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
                أنشئ سيرتي الذاتية
              </Link>
              <Link href="/cv-builder" className="bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-850 border border-zinc-200 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 font-bold px-8 py-4 rounded-full shadow-sm transition-all duration-200">
                مشاهدة القوالب
              </Link>
            </div>
          </FadeUp>
        </div>

        {/* المعاينة الحركية العائمة الدقيقة التي تعرض صورة مستخدم دائرية فخمة كمنصة Kickresume */}
        <div className="lg:col-span-5 relative flex justify-center">
          <FadeUp delay={0.25}>
            <div className="w-full max-w-[380px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/[0.06] rounded-3xl shadow-2xl p-6 relative overflow-hidden transition-transform duration-500 hover:scale-[1.02]">
              <div className="absolute top-0 left-0 right-0 h-2 bg-primary-500" />
              
              <div className="flex items-center gap-4 mb-6 pt-2">
                {/* صورة المستخدم الدائرية ذات الحدود الفخمة كمحاكاة واقعية لـ Kickresume */}
                <div className="w-14 h-14 rounded-full border-2 border-[#ff5e59] overflow-hidden bg-neutral-100 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">سارة الهاشمي</h3>
                  <p className="text-xs text-primary-500 font-semibold">محلل مالي أول</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-zinc-500 dark:text-zinc-400">
                <div className="border-r-2 border-primary-500 pr-3">
                  <h4 className="font-bold text-zinc-900 dark:text-white mb-1 text-sm">الملخص المهني</h4>
                  <p className="leading-relaxed">أخصائية تمويل بخبرة تزيد عن 5 سنوات في التخطيط وبناء التقارير المالية الذكية للشركات الناشئة.</p>
                </div>

                <div className="border-r-2 border-zinc-200 dark:border-zinc-800 pr-3">
                  <h4 className="font-bold text-zinc-900 dark:text-white mb-1 text-sm">الخبرات العملية</h4>
                  <p className="font-semibold text-zinc-700 dark:text-zinc-300">محلل مالي @ بنك مسار (2021 - الآن)</p>
                  <p className="mt-1 leading-relaxed">- صياغة خطط استثمارية ذكية ورفع نسب أرباح المحافظ السحابية.</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
