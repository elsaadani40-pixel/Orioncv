'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiFileText, FiMail, FiCpu, FiBriefcase, FiBarChart2, FiSettings, FiX } from 'react-icons/fi';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: FiHome },
  { href: '/cv-builder', label: 'Resumes', icon: FiFileText },
  { href: '/cover-letter', label: 'Cover Letters', icon: FiMail },
  { href: '/ai-assistant', label: 'AI Assistant', icon: FiCpu },
  { href: '/analyze', label: 'Jobs', icon: FiBriefcase },
  { href: '/career-map', label: 'Analytics', icon: FiBarChart2 },
  { href: '/settings', label: 'Settings', icon: FiSettings },
];

export function MobileDrawer({ isOpen, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-black/80 backdrop-blur-2xl border-r border-white/10 z-50 flex flex-col"
          >
            <div className="flex justify-between items-center p-5 border-b border-white/10">
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">Orion CV</span>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition">
                <FiX size={22} />
              </button>
            </div>
            <nav className="flex-1 py-6 px-4 space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                      isActive ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/5'
                    }`}
                  >
                    <item.icon size={22} />
                    <span className="text-base font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="p-5 border-t border-white/10 text-xs text-gray-500">
              © Orion CV — AI Career OS
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
