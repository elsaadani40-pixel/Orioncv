'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { Container } from '../shared/containers';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/85 backdrop-blur-md border-b border-zinc-100 dark:border-white/[0.04] transition-all duration-200" dir="rtl">
      <Container className="h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-full bg-primary-500 animate-pulse"></span>
          <span className="text-xl font-bold font-heading text-zinc-900 dark:text-white tracking-tight">Orion CV</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/cv-builder" className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">منشئ السيرة الذاتية</Link>
          <Link href="/analyze" className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">تحليل الـ ATS</Link>
          <Link href="/cover-letter" className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">الخطاب التعريفي</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/auth" className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">تسجيل الدخول</Link>
          <Link href="/cv-builder" className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-md transition duration-200">إنشاء سيرتي الذاتية</Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-black border-b border-zinc-100 dark:border-white/[0.04] p-6 flex flex-col gap-4 shadow-xl z-50"
          >
            <Link href="/cv-builder" onClick={() => setOpen(false)} className="text-base font-semibold text-zinc-700 dark:text-zinc-300">منشئ السيرة الذاتية</Link>
            <Link href="/analyze" onClick={() => setOpen(false)} className="text-base font-semibold text-zinc-700 dark:text-zinc-300">تحليل الـ ATS</Link>
            <Link href="/cover-letter" onClick={() => setOpen(false)} className="text-base font-semibold text-zinc-700 dark:text-zinc-300">الخطاب التعريفي</Link>
            <div className="h-px bg-zinc-100 dark:bg-white/[0.04] my-2"></div>
            <Link href="/auth" onClick={() => setOpen(false)} className="text-base font-semibold text-zinc-700 dark:text-zinc-300">تسجيل الدخول</Link>
            <Link href="/cv-builder" onClick={() => setOpen(false)} className="bg-primary-500 text-white text-center font-bold py-3 rounded-full shadow-md">أنشئ سيرتك الذاتية الآن</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
