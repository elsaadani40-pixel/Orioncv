'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiHome, FiFileText, FiBarChart2, FiMail, FiGlobe, FiSettings, FiUser, FiLogOut, FiX } from 'react-icons/fi';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { supabase } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

const navItems = [
  { href: '/dashboard', label: 'الرئيسية', icon: FiHome },
  { href: '/analyze', label: 'تحليل السيرة (ATS)', icon: FiBarChart2 },
  { href: '/cv-builder', label: 'منشئ السيرة الذاتية', icon: FiFileText },
  { href: '/cover-letter', label: 'الخطاب التعريفي', icon: FiMail },
  { href: '/portfolio/builder', label: 'الموقع الشخصي', icon: FiGlobe },
  { href: '/dashboard/settings', label: 'إعدادات الحساب', icon: FiSettings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUserEmail(data.user.email || 'زائر');
      }
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/auth';
  };

  return (
    <aside 
      className={`fixed inset-y-0 right-0 z-40 w-72 bg-zinc-950 border-l border-white/[0.04] shadow-2xl transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } lg:translate-x-0`}
      dir="rtl"
    >
      <div className="flex flex-col h-full">
        {/* رأس القائمة */}
        <div className="flex items-center justify-between p-6 border-b border-white/[0.04]">
          <Link href="/dashboard" className="flex items-center gap-2" onClick={onClose}>
            <span className="w-3 h-3 rounded-full bg-primary-500 animate-pulse"></span>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-orange-400 bg-clip-text text-transparent font-heading">
              Orion CV
            </span>
          </Link>
          <button 
            onClick={onClose} 
            className="lg:hidden p-1.5 rounded-xl border border-white/[0.06] bg-zinc-900 text-zinc-400 hover:text-white transition"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* روابط التنقل والميزات الفاخرة */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto hide-scrollbar">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 relative ${
                  isActive 
                    ? 'text-primary-500' 
                    : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                }`}
              >
                {/* مؤشر الخلفية النشط الناعم */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-primary-500/10 border-r-4 border-primary-500 rounded-xl pointer-events-none"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <item.icon className={`ml-3.5 h-5 w-5 relative z-10 ${isActive ? 'text-primary-500' : 'text-zinc-500'}`} />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* تذييل المستخدم المتكامل مع أزرار التحكم */}
        <div className="p-5 border-t border-white/[0.04] bg-zinc-950/60">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center min-w-0">
              <div className="flex-shrink-0 bg-zinc-900 border border-white/[0.06] rounded-full p-2 text-zinc-300">
                <FiUser size={18} />
              </div>
              <div className="mr-3 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{userEmail?.split('@')[0] || 'زائر'}</p>
                <p className="text-xs text-zinc-500 truncate">{userEmail || 'غير مسجل'}</p>
              </div>
            </div>
            {/* زر تغيير المظهر المدمج والآمن */}
            <ThemeToggle />
          </div>
          
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-400 text-sm font-bold bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 py-2.5 rounded-xl transition-all duration-200"
          >
            <FiLogOut size={16} /> تسجيل الخروج
          </button>
        </div>
      </div>
    </aside>
  );
}
