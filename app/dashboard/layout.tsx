'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { FiMenu } from 'react-icons/fi';
import { Sidebar } from '@/components/dashboard/Sidebar'; // استيراد المكون المستقل الفاخر

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-zinc-100" dir="rtl">
      {/* زر القائمة الطافي للجوال */}
      <div className="lg:hidden fixed top-4 right-4 z-30">
        <button 
          onClick={() => setSidebarOpen(true)} 
          className="p-2.5 rounded-xl bg-zinc-900 border border-white/[0.06] shadow-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition"
        >
          <FiMenu size={24} />
        </button>
      </div>

      {/* استدعاء وتجهيز القائمة الجانبية المستقلة الفاخرة */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* المحتوى الرئيسي للوحة التحكم مع المحاذاة الدقيقة للمسافات */}
      <main className="lg:pr-72 transition-all duration-300 min-h-screen">
        <div className="px-4 py-8 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
