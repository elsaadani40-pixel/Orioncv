'use client';

import { motion } from 'framer-motion';
import { Settings3DIcon, Analytics3DIcon, Skills3DIcon, Experience3DIcon, Document3DIcon, Rocket3DIcon, Globe3DIcon } from '@/components/ui/3d-icons';

const tools = [
  { name: 'LinkedIn Import', icon: <User3DIcon size={32} />, description: 'استيراد بيانات حسابك' },
  { name: 'PDF Import', icon: <Document3DIcon size={32} />, description: 'رفع سيرة ذاتية موجودة' },
  { name: 'Resume Builder', icon: <Skills3DIcon size={32} />, description: 'إنشاء سيرة جديدة' },
  { name: 'Cover Letter', icon: <Rocket3DIcon size={32} />, description: 'توليد خطاب تعريف' },
  { name: 'Website Builder', icon: <Globe3DIcon size={32} />, description: 'موقع شخصي' },
  { name: 'ATS Scanner', icon: <Analytics3DIcon size={32} />, description: 'تحسين للـ ATS' },
  { name: 'AI Optimizer', icon: <Experience3DIcon size={32} />, description: 'اقتراحات ذكية' },
];

export function ToolsSection() {
  return (
    <section>
      <h2 className="section-title text-xl mb-5">جميع الأدوات</h2>
      <div className="overflow-x-auto pb-2 -mx-4 px-4 scrollbar-thin">
        <div className="flex gap-4 w-max">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -4 }}
              className="glass-card w-40 p-4 flex-shrink-0 text-center"
            >
              <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                {tool.icon}
              </div>
              <h3 className="font-medium text-white text-sm">{tool.name}</h3>
              <p className="text-xs text-zinc-400 mt-1">{tool.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
