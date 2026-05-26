'use client';

import { motion } from 'framer-motion';
import { FiMic, FiPlay } from 'react-icons/fi';

export function InterviewsSection() {
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="section-title text-xl">AI Interview Practice</h2>
        <button className="text-xs text-primary hover:text-primary/80 transition">Start practicing →</button>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.01 }}
        className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-5 border border-primary/20 backdrop-blur-sm"
      >
        <div className="flex flex-col sm:flex-row gap-4 items-center text-center sm:text-right">
          <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary"><FiMic size={28} /></div>
          <div className="flex-1">
            <h3 className="font-semibold text-white text-lg">Mock Interview with AI</h3>
            <p className="text-sm text-gray-400 mt-1">Practice with real questions tailored to your job target. Get instant feedback.</p>
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="px-6 py-2 rounded-full bg-primary text-white flex items-center gap-2 shadow-md">
            <FiPlay size={14} /> Start Practice
          </motion.button>
        </div>
        <div className="mt-5 flex justify-between text-xs text-gray-500">
          <span>✅ 2 practice sessions this week</span>
          <span>📈 +15% confidence</span>
        </div>
      </motion.div>
    </section>
  );
}
