'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '../shared/containers';

export default function Footer() {
  return (
    <footer className="bg-[#050916] text-zinc-400 py-16 border-t border-white/[0.03]">
      <Container className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 text-right" dir="rtl">
        <div>
          <h3 className="text-white font-bold text-lg mb-4 font-heading">Orion CV</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">نظام التشغيل المهني الأحدث بالذكاء الاصطناعي لتأميم ومضاعفة فرص قبولك في سوق العمل.</p>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">المنتجات</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cv-builder" className="hover:text-white transition">منشئ السيرة الذاتية</Link></li>
            <li><Link href="/cover-letter" className="hover:text-white transition">الخطاب التعريفي</Link></li>
            <li><Link href="/analyze" className="hover:text-white transition">تحليل الـ ATS</Link></li>
            <li><Link href="/portfolio/builder" className="hover:text-white transition">الموقع الشخصي</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">الشركة</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition">عن المنصة</Link></li>
            <li><Link href="/pricing" className="hover:text-white transition">خطط الأسعار</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition">سياسة الخصوصية</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">الدعم والمساعدة</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/help" className="hover:text-white transition">مركز المساعدة</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">اتصل بنا</Link></li>
          </ul>
        </div>
      </Container>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/[0.03] text-center text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} Orion CV. جميع الحقوق محفوظة. تم تصميمه بكل فخر لتقديم أفضل كفاءة مهنية.
      </div>
    </footer>
  );
}
