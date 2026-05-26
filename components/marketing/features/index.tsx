'use client';

import React from 'react';
import { Container } from '../shared/containers';
import { FadeUp } from '../animations';
import {
  ResumeBuilder3DIcon,
  CoverLetter3DIcon,
  Templates3DIcon,
  Resignation3DIcon,
  MobileApp3DIcon,
  Examples3DIcon,
  Ats3DIcon,
  Website3DIcon,
  Proofreading3DIcon,
  CareerMap3DIcon,
  ReWriter3DIcon,
} from '../shared/icons';

const tools = [
  { id: '1', icon: <ResumeBuilder3DIcon />, title: 'منشئ السيرة بالـ AI', desc: 'بناء وتخصيص سيرة ذاتية دلالية متوافقة مع الـ ATS بلمسة ذكية فخمة.' },
  { id: '2', icon: <CoverLetter3DIcon />, title: 'منشئ الخطاب التعريفي', desc: 'توليد خطابات مخصصة لكل وظيفة تجذب انتباه لجنة التوظيف تلقائياً.' },
  { id: '3', icon: <Templates3DIcon />, title: '40+ قالب احترافي', desc: 'قوالب سير ذاتية منسقة ومعتمدة ومصممة بأعلى جودة بصرية للطباعة.' },
  { id: '4', icon: <Resignation3DIcon />, title: 'خطاب الاستقالة بالـ AI', desc: 'صياغة خطابات استقالة مهنية وراقية لحفظ الود والعلاقات عند الرحيل.' },
  { id: '5', icon: <MobileApp3DIcon />, title: 'منشئ السير للجوال', desc: 'تصميم وبناء وتنزيل سيرتك الذاتية مباشرة من هاتفك بسهولة وسرعة.' },
  { id: '6', icon: <Examples3DIcon />, title: '1,500+ مثال حقيقي', desc: 'تصفح سِيَر ذاتية حقيقية لمرشحين تم توظيفهم في قوقل وأمازون وناسا.' },
  { id: '7', icon: <Ats3DIcon />, title: 'فاحص الـ ATS الذكي', desc: 'قياس وفحص توافق سيرتك الذاتية مع نظام الفرز والحصول على نصائح محسنة.' },
  { id: '8', icon: <Website3DIcon />, title: 'منشئ الموقع الشخصي', desc: 'تحويل السيرة الذاتية إلى محفظة أعمال وموقع ويب شخصي بضغطة واحدة.' },
  { id: '9', icon: <Proofreading3DIcon />, title: 'التدقيق اللغوي التلقائي', desc: 'التأكد من خلو سيرتك الذاتية من أي أخطاء إملائية أو لغوية بذكاء واحترافية.' },
  { id: '10', icon: <CareerMap3DIcon />, title: 'الخريطة المهنية الذكية', desc: 'تخطيط مسارك المهني المستقبلي ومعرفة الفجوات والدورات والمهارات المطلوبة لترقيتك.' },
  { id: '11', icon: <ReWriter3DIcon />, title: 'محسّن الصياغة المهنية', desc: 'إعادة صياغة المهام والخبرات بأسلوب إنجازات STAR قوي وجذاب للتوظيف.' },
];

export default function Features() {
  return (
    <section className="py-24 bg-[#0a1128] text-white relative overflow-hidden">
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[500px] h-[500px] bg-primary-500/5 blur-[120px] rounded-full pointer-events-none" />

      <Container className="relative z-10 text-center">
        <FadeUp delay={0.05}>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">الأدوات المهنية الوحيدة التي ستحتاجها</h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto mb-16">
            حلول برمجية متكاملة مدعومة بالكامل بالذكاء الاصطناعي لتأمين مسارك المهني ومساعدتك في الفوز بأفضل الفرص.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-right" dir="rtl">
          {tools.map((tool, idx) => (
            <FadeUp key={tool.id} delay={0.05 * idx}>
              <div className="bg-zinc-950/80 border border-white/[0.05] p-6 rounded-3xl hover:border-primary-500/30 transition duration-300">
                <div className="mb-4">{tool.icon}</div>
                <h3 className="text-lg font-bold mb-1 text-white">{tool.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{tool.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
