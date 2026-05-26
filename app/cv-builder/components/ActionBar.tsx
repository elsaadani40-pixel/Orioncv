'use client';

import { FiEye, FiEyeOff, FiDownload, FiSave, FiChevronLeft } from 'react-icons/fi';

interface ActionBarProps {
  previewMode: boolean;
  onTogglePreview: () => void;
  onExport: () => void;
  onSave: () => void;
  onBack: () => void;
  exporting: boolean;
  saving: boolean;
}

export function ActionBar({ previewMode, onTogglePreview, onExport, onSave, onBack, exporting, saving }: ActionBarProps) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
      <button onClick={onBack} className="flex items-center gap-1 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-full px-4 py-2 shadow-sm dark:text-white">
        <FiChevronLeft /> العودة للقوالب
      </button>
      <div className="flex gap-3">
        <button onClick={onTogglePreview} className="flex items-center gap-1 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-full px-4 py-2 dark:text-white">
          {previewMode ? <FiEyeOff /> : <FiEye />} {previewMode ? 'إخفاء' : 'معاينة'}
        </button>
        <button onClick={onExport} disabled={exporting} className="flex items-center gap-1 bg-green-500 text-white rounded-full px-4 py-2 disabled:opacity-50">
          <FiDownload /> {exporting ? 'جاري...' : 'PDF'}
        </button>
        <button onClick={onSave} disabled={saving} className="btn-gradient flex items-center gap-1 rounded-full px-5 py-2">
          <FiSave /> حفظ
        </button>
      </div>
    </div>
  );
}
