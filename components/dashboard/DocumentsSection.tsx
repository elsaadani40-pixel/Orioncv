'use client';

import { motion } from 'framer-motion';
import { FiPlus, FiMoreHorizontal, FiDownload, FiEdit2, FiTrash2 } from 'react-icons/fi';

const resumes = [
  { id: 1, title: 'Frontend Developer', lastEdited: '2 hours ago', type: 'PDF' },
  { id: 2, title: 'Full Stack Engineer', lastEdited: 'Yesterday', type: 'DOCX' },
  { id: 3, title: 'Product Manager', lastEdited: '3 days ago', type: 'PDF' },
];

export function DocumentsSection() {
  return (
    <section>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="section-title">Your Resumes</h2>
          <p className="section-subtitle">Create, edit, and manage your professional resumes</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-medium shadow-md hover:shadow-lg transition"
        >
          <FiPlus size={16} /> New Resume
        </motion.button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {resumes.map((resume, i) => (
          <motion.div
            key={resume.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass-card p-5"
          >
            <div className="flex justify-between items-start">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-lg text-white truncate">{resume.title}</h3>
                <p className="text-xs text-gray-400 mt-1">Last edited {resume.lastEdited}</p>
              </div>
              <button className="p-1 rounded-full hover:bg-white/10 transition"><FiMoreHorizontal size={18} /></button>
            </div>
            <div className="mt-3">
              <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300">{resume.type}</span>
            </div>
            <div className="mt-5 flex gap-2 justify-end">
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"><FiEdit2 size={16} /></button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"><FiDownload size={16} /></button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"><FiTrash2 size={16} /></button>
            </div>
          </motion.div>
        ))}
        <div className="glass-card border border-dashed border-white/20 flex flex-col items-center justify-center p-6 text-center">
          <FiPlus size={32} className="text-gray-400 mb-2" />
          <span className="text-sm font-medium text-gray-300">Create new resume</span>
          <span className="text-xs text-gray-500 mt-1">Start from scratch or use AI</span>
        </div>
      </div>
    </section>
  );
}
