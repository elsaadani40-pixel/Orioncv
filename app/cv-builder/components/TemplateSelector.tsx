'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiGrid, FiLayers, FiBriefcase, FiZap, FiHexagon } from 'react-icons/fi';
import { getAllTemplates } from '@/lib/resume/templates/registry';

// استخراج الفئة من معرف القالب (مثلاً modern-1 -> Modern)
const getCategoryFromId = (id: string): string => {
  if (id.startsWith('modern')) return 'Modern';
  if (id.startsWith('executive')) return 'Executive';
  if (id.startsWith('creative')) return 'Creative';
  if (id.startsWith('minimal')) return 'Minimal';
  if (id.startsWith('tech')) return 'Tech';
  return 'Other';
};

// أيقونات الفئات
const categoryIcons: Record<string, React.ReactNode> = {
  All: <FiGrid className="h-4 w-4" />,
  Modern: <FiZap className="h-4 w-4" />,
  Executive: <FiBriefcase className="h-4 w-4" />,
  Creative: <FiHexagon className="h-4 w-4" />,
  Minimal: <FiLayers className="h-4 w-4" />,
  Tech: <FiZap className="h-4 w-4" />,
};

interface TemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void;
}

export function TemplateSelector({ onSelectTemplate }: TemplateSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const templates = getAllTemplates();

  // إضافة الفئة إلى كل قالب (مؤقتاً)
  const templatesWithCategory = templates.map(tpl => ({
    ...tpl,
    category: getCategoryFromId(tpl.id),
  }));

  // إحصائيات الفئات
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: templates.length };
    templatesWithCategory.forEach(tpl => {
      counts[tpl.category] = (counts[tpl.category] || 0) + 1;
    });
    return counts;
  }, [templatesWithCategory]);

  // فلترة القوالب
  const filteredTemplates = useMemo(() => {
    return templatesWithCategory.filter(tpl => {
      const matchesCategory = activeCategory === 'All' || tpl.category === activeCategory;
      const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [templatesWithCategory, activeCategory, searchQuery]);

  const categories = ['All', 'Modern', 'Executive', 'Creative', 'Minimal', 'Tech'];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header with title and search */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">اختر قالب سيرتك الذاتية</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">50+ قالباً احترافياً مصمماً بأحدث المعايير العالمية</p>
      </div>

      {/* Search and filter bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن قالب..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-10 pl-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {categoryIcons[cat]}
              <span>{cat}</span>
              <span className={`text-xs ${activeCategory === cat ? 'text-white/80' : 'text-gray-400'}`}>({categoryCounts[cat] || 0})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Templates grid */}
      <AnimatePresence>
        <motion.div
          key={activeCategory + searchQuery}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredTemplates.map((tpl, idx) => (
            <motion.div
              key={tpl.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              onClick={() => onSelectTemplate(tpl.id)}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 cursor-pointer overflow-hidden transition-all duration-300"
            >
              {/* Preview thumbnail (gradient with category badge) */}
              <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 dark:from-primary/10 dark:to-transparent">
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 dark:bg-gray-800/90 px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 backdrop-blur-sm">
                    {categoryIcons[tpl.category]}
                    <span>{tpl.category}</span>
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-500 dark:text-gray-400">اختر القالب</span>
                </div>
              </div>
              {/* Template info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{tpl.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                  {tpl.sections.map(s => s.title || s.id).join(' • ')}
                </p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs text-primary">احترافي</span>
                  <button className="text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition">اختر →</button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">لا توجد قوالب تطابق بحثك. جرب كلمات أخرى.</p>
        </div>
      )}
    </div>
  );
}
