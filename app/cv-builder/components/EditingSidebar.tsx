'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCVStore } from '@/store/cvStore';
import { FiUser, FiBriefcase, FiCamera, FiTrash2 } from 'react-icons/fi';
import { slideInRight, staggerContainer } from '@/lib/design-system/motion';
import React, { useRef } from 'react';

export function EditingSidebar({ isOpen }) {
  const { 
    setFullName, setTitle, setEmail, setPhone, setLocation, setSummary, setPhoto,
    fullName, title, email, phone, location, summary, photo 
  } = useCVStore() as any;

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setPhoto(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 320, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="relative bg-white dark:bg-neutral-800 border-l border-neutral-200 dark:border-neutral-700 overflow-hidden flex-shrink-0"
          style={{ width: 320 }}
        >
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="h-full overflow-y-auto p-4 space-y-6 hide-scrollbar text-right"
            dir="rtl"
          >
            <motion.div variants={slideInRight} className="space-y-4">
              <h3 className="text-sm font-semibold text-neutral-500 mb-3 flex items-center gap-2">
                <FiUser /> البيانات الشخصية
              </h3>

              <div className="flex flex-col items-center gap-2 py-2">
                <div className="relative group w-20 h-20 rounded-full bg-neutral-100 dark:bg-neutral-700 border-2 border-dashed border-neutral-300 dark:border-neutral-600 flex items-center justify-center overflow-hidden">
                  {photo ? (
                    <>
                      <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                      <div 
                        onClick={() => setPhoto('')}
                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      >
                        <FiTrash2 className="text-red-500" size={18} />
                      </div>
                    </>
                  ) : (
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="text-neutral-400 hover:text-primary-500 transition flex flex-col items-center gap-1"
                    >
                      <FiCamera size={18} />
                      <span className="text-[10px]">رفع صورة</span>
                    </button>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handlePhotoChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>

              <input type="text" placeholder="الاسم الكامل" value={fullName} onChange={e => setFullName(e.target.value)} className="input-modern text-sm" />
              <input type="text" placeholder="المسمى الوظيفي" value={title} onChange={e => setTitle(e.target.value)} className="input-modern text-sm" />
              <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)} className="input-modern text-sm" />
              <input type="tel" placeholder="رقم الهاتف" value={phone} onChange={e => setPhone(e.target.value)} className="input-modern text-sm" />
              <input type="text" placeholder="الموقع" value={location} onChange={e => setLocation(e.target.value)} className="input-modern text-sm" />
            </motion.div>

            <motion.div variants={slideInRight} className="space-y-3">
              <h3 className="text-sm font-semibold text-neutral-500 mb-3 flex items-center gap-2">
                <FiBriefcase /> الملخص المهني
              </h3>
              <textarea rows={4} placeholder="الملخص الاحترافي..." value={summary} onChange={e => setSummary(e.target.value)} className="input-modern text-sm" />
            </motion.div>

          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
