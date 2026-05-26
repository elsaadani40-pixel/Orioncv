'use client';

import { motion } from 'framer-motion';
import { FiTarget } from 'react-icons/fi';

export function CareerMapSection() {
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="section-title text-xl">Career Map</h2>
        <button className="text-xs text-primary hover:text-primary/80 transition">View full map →</button>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        className="glass-card p-5"
      >
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <Globe3DIcon size={48} />
          <div className="flex-1">
            <h3 className="font-semibold text-white text-lg">AI Career Path</h3>
            <p className="text-sm text-gray-400 mt-1">Based on your skills, we recommend: Senior Frontend → Tech Lead → Engineering Manager.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="bg-white/10 rounded-full px-3 py-1 text-xs text-gray-300">React</span>
              <span className="bg-white/10 rounded-full px-3 py-1 text-xs text-gray-300">TypeScript</span>
              <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs">+ System Design</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
