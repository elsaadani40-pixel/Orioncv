'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '../shared/containers';
import { FadeUp } from '../animations';

export default function CTA() {
  return (
    <section className="py-24 bg-primary-500 text-white relative overflow-hidden">
      <Container className="text-center relative z-10">
        <FadeUp delay={0.05}>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">جاهز لبدء رحلتك المهنية؟</h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="mt-4 text-xl text-white/90 max-w-2xl mx-auto mb-8">
            انضم إلى آلاف الباحثين عن عمل الذين حصلوا على وظائف أحلامهم باستخدام Orion CV.
          </p>
        </FadeUp>
        <FadeUp delay={0.15}>
          <Link href="/cv-builder" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-primary-500 font-bold shadow-lg hover:bg-zinc-100 transition duration-200">
            أنشئ سيرتك الذاتية الآن
          </Link>
        </FadeUp>
      </Container>
    </section>
  );
}
