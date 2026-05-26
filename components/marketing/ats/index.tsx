'use client';

import React from 'react';
import { Container } from '../shared/containers';
import { FadeUp } from '../animations';
import { FiCheck } from 'react-icons/fi';

export default function AtsSimulation() {
  return (
    <section className="py-24 bg-white dark:bg-black border-t border-zinc-100 dark:border-white/[0.04]">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* شاشة التحاكيات الذكية */}
        <div className="relative flex justify-center order-2 lg:order-1">
          <FadeUp delay={0.1}>
            <div className="w-full max-w-[450px] bg-zinc-950 border border-zinc-900 rounded-3xl p-6 shadow-2xl relative text-right" dir="rtl">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5e59] animate-pulse"></span>
                <span className="text-xs text-zinc-400 font-bold">Orion ATS Evaluator</span>
              </div>
              <h4 className="text-sm font-bold text-zinc-300 mb-2">المسمى الوظيفي: مدير تسويق</h4>
              <p className="text-xs text-zinc-500 leading-relaxed border-r border-zinc-800 pr-3">
                - إدارة وتطوير استراتيجيات التسويق الرقمي للشركة وزيادة التفاعل بنسبة 25%. <br />
                - تنسيق وإطلاق الحملات الإعلانية المدفوعة على منصات التواصل الاجتماعي ومراقبة الأداء.
              </p>
              <div className="mt-6 flex justify-end">
                <button className="bg-[#ff5e59] hover:bg-[#e04e49] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1 transition">
                  💡 أعد الصياغة بالـ STAR
                </button>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* النصوص التوضيحية ثنائية اللغة لـ ATS */}
        <div className="space-y-6 text-right order-1 lg:order-2" dir="rtl">
          <FadeUp delay={0.05}>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white font-heading">دع الذكاء الاصطناعي يكتب سيرتك الذاتية</h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              لا داعي للقلق حيال الصياغة أو اختيار الكلمات؛ حيث يقوم منشئ ومحلل السير الذاتية بالذكاء الاصطناعي لدينا بصياغة وتطريز إنجازاتك بأسلوب احترافي يتخطى أنظمة الفرز والـ ATS تلقائياً.
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 font-semibold">
              <li className="flex items-center gap-2"><FiCheck className="text-[#ff5e59] h-5 w-5" /> استخراج وتطريز المهارات دلالياً.</li>
              <li className="flex items-center gap-2"><FiCheck className="text-[#ff5e59] h-5 w-5" /> كتابة الإنجازات بطريقة STAR الاحترافية.</li>
              <li className="flex items-center gap-2"><FiCheck className="text-[#ff5e59] h-5 w-5" /> تصفية وتعبئة المهارات المفقودة بضغطة زر.</li>
            </ul>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
