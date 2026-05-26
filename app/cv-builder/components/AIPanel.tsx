'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiZap, FiTrendingUp, FiTarget, FiCheckCircle, FiLoader } from 'react-icons/fi'; // تفعيل FiZap المعتمدة
import { useCVStore } from '@/store/cvStore';
import { slideInLeft, fadeIn } from '@/lib/design-system/motion';

export function AIPanel({ isOpen, cvData }) {
  const [analyzing, setAnalyzing] = useState(false);
  const [suggestions, setSuggestions] = useState<any>(null);

  const analyzeATS = async () => {
    setAnalyzing(true);
    setTimeout(() => {
      setSuggestions({
        score: 78,
        matchedSkills: ['React', 'TypeScript', 'Next.js'],
        missingSkills: ['GraphQL', 'Testing'],
        recommendations: ['أضف الكلمات المفتاحية: GraphQL, Jest'],
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 320, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 overflow-hidden flex-shrink-0"
          style={{ width: 320 }}
        >
          <motion.div
            variants={fadeIn}
            initial="initial"
            animate="animate"
            className="h-full overflow-y-auto p-4 space-y-6 hide-scrollbar"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <FiZap className="text-primary-500" /> AI Assistant
              </h2>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={analyzeATS}
                disabled={analyzing}
                className="px-3 py-1.5 bg-[#ff5e59]/10 text-[#ff5e59] rounded-full text-sm font-medium"
              >
                {analyzing ? <FiLoader className="animate-spin" /> : 'تحليل ATS'}
              </motion.button>
            </div>
            {suggestions && (
              <motion.div variants={slideInLeft} className="space-y-4 text-right" dir="rtl">
                <motion.div whileHover={{ scale: 1.01 }} className="bg-neutral-50 dark:bg-neutral-700/50 p-3 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">درجة ATS</span>
                    <span className="text-2xl font-bold text-[#ff5e59]">{suggestions.score}%</span>
                  </div>
                  <motion.div className="h-2 bg-neutral-200 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${suggestions.score}%` }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="h-full bg-[#ff5e59] rounded-full"
                    />
                  </motion.div>
                </motion.div>
                <div>
                  <h4 className="text-sm font-medium mb-2">مهارات متطابقة</h4>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.matchedSkills.map((s: string) => (
                      <motion.span
                        key={s}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">مهارات مفقودة</h4>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.missingSkills.map((s: string) => (
                      <motion.span
                        key={s}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                        className="px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 rounded-full text-xs"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">توصيات</h4>
                  <ul className="space-y-1 text-sm text-neutral-600 dark:text-neutral-300">
                    {suggestions.recommendations.map((r: string, i: number) => (
                      <motion.li
                        key={i}
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 + i * 0.05 }}
                        className="flex items-start gap-2"
                      >
                        <FiCheckCircle className="text-[#ff5e59] mt-0.5" size={14} /> {r}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
