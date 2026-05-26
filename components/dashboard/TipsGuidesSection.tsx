'use client';

import { motion } from 'framer-motion';

const articles = [
  { title: '10 ATS-Friendly Resume Tips', readTime: '5 min', category: 'Tips' },
  { title: 'How to Write a Cover Letter That Stands Out', readTime: '7 min', category: 'Guide' },
  { title: 'Mastering the STAR Method', readTime: '4 min', category: 'Interview' },
];

export function TipsGuidesSection() {
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="section-title text-xl">Tips & Guides</h2>
        <button className="text-xs text-primary hover:text-primary/80 transition">Explore library →</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.map((article, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass-card p-4"
          >
            <div className="h-32 rounded-xl bg-gradient-to-br from-white/10 to-white/5 mb-3" />
            <div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">{article.category}</span>
              <h3 className="font-semibold text-white mt-2 line-clamp-2">{article.title}</h3>
              <p className="text-xs text-gray-400 mt-1">{article.readTime} read</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
