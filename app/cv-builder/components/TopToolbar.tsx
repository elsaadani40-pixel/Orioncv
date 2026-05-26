'use client';

import { motion } from 'framer-motion';
import { FiMenu, FiEye, FiFileText, FiDownload, FiSave, FiChevronLeft, FiShare2, FiCpu } from 'react-icons/fi';
import { fadeIn } from '@/lib/design-system/motion';

export function TopToolbar({
  previewMode,
  onPreviewModeChange,
  onExport,
  onSave,
  exporting,
  saving,
  shareLink,
  onToggleSidebar,
  onToggleAI,
  isSidebarOpen,
  isAIPanelOpen,
  onBack,
}) {
  return (
    <motion.div
      variants={fadeIn}
      initial="initial"
      animate="animate"
      className="glass sticky top-0 z-20 px-4 py-2 flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800"
    >
      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
        >
          <FiMenu size={20} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
        >
          <FiChevronLeft size={20} />
        </motion.button>
        <div className="h-6 w-px bg-neutral-300 dark:bg-neutral-700 mx-1" />
        <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl p-1">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onPreviewModeChange('web')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${previewMode === 'web' ? 'bg-white dark:bg-neutral-700 shadow-sm' : ''}`}
          >
            <FiEye className="inline mr-1" size={14} /> معاينة
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onPreviewModeChange('pdf')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${previewMode === 'pdf' ? 'bg-white dark:bg-neutral-700 shadow-sm' : ''}`}
          >
            <FiFileText className="inline mr-1" size={14} /> PDF
          </motion.button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onExport}
          disabled={exporting}
          className="px-4 py-2 rounded-xl bg-green-500 text-white text-sm font-medium shadow-md hover:bg-green-600 transition"
        >
          <FiDownload className="inline mr-1" size={14} /> {exporting ? 'جاري...' : 'تصدير PDF'}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSave}
          disabled={saving}
          className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium shadow-md hover:bg-primary-dark transition"
        >
          <FiSave className="inline mr-1" size={14} /> حفظ
        </motion.button>
        {shareLink && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigator.clipboard.writeText(shareLink)}
            className="p-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            <FiShare2 size={18} />
          </motion.button>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggleAI}
          className={`p-2 rounded-xl transition ${isAIPanelOpen ? 'bg-primary/10 text-primary' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
        >
          <FiCpu size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
}
