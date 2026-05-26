'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { Container } from '../shared/containers';
import { FadeUp } from '../animations';

const items = [
  { q: "لماذا يُعد منشئ السيرة الذاتية بالذكاء الاصطناعي لـ Orion CV هو الأفضل؟", a: "لأنه مصمم ومنقح هندسياً ليعتمد على محرك فحص حقيقي متوافق مع خوارزميات الـ ATS ثنائية اللغة ليعزز مهاراتك بشكل طبيعي ومبرر يحميك من الفحص الآلي." },
  { q: "هل بياناتي آمنة ومحمية في الموقع؟", a: "نعم بكل تأكيد. نحن نلتزم بأعلى معايير الحماية والأمان وتأمين الجلسات السحابية (JWT)، ويتم تشفير بياناتك وعزلها بالكامل في خوادم قاعدة بيانات Supabase." },
  { q: "هل يمكنني مشاركة السيرة الذاتية أو الموقع الشخصي برابط مباشر؟", a: "نعم، بمجرد حفظ السيرة الذاتية أو الموقع الشخصي، يقوم خادمنا بإنشاء رابط مشاركة آمن وفريد (Slug) لترسله للشركات أو تضعه في حسابك على LinkedIn." }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white dark:bg-black border-t border-zinc-100 dark:border-white/[0.04]">
      <Container className="max-w-4xl text-right" dir="rtl">
        <FadeUp delay={0.05}>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-zinc-900 dark:text-white text-center mb-4">الأسئلة الشائعة</h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="text-zinc-500 text-center mb-16">إذا لم تجد إجابة لاستفسارك هنا، فلا تتردد في الاتصال بفريق دعم العملاء المتواجد دائماً لمساعدتك.</p>
        </FadeUp>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <FadeUp key={idx} delay={0.05 * idx}>
              <div className="border border-zinc-200 dark:border-white/[0.06] rounded-2xl overflow-hidden transition-all duration-200">
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full p-5 flex items-center justify-between font-bold text-zinc-900 dark:text-white bg-zinc-50 dark:bg-zinc-950/40 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
                >
                  <span className="text-right text-base md:text-lg">{item.q}</span>
                  <FiChevronDown className={`transform transition-transform ${openIdx === idx ? 'rotate-180 text-primary-500' : 'text-zinc-400'}`} size={20} />
                </button>
                <AnimatePresence initial={false}>
                  {openIdx === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden bg-white dark:bg-zinc-950"
                    >
                      <p className="p-5 text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed border-t border-zinc-100 dark:border-white/[0.04]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
