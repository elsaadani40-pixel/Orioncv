'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { FiHome, FiFileText, FiBarChart2, FiUser, FiLogOut, FiMenu, FiX } from 'react-icons/fi';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  const navItems = [
    { href: '/dashboard', label: 'لوحة التحكم', icon: FiHome },
    { href: '/analyze', label: 'تحليل CV', icon: FiBarChart2 },
    { href: '/cv-builder', label: 'إنشاء CV', icon: FiFileText },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: 'rgba(10, 15, 30, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 200, 255, 0.2)',
          padding: '0.75rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}
      >
        <Link href="/dashboard" style={{ textDecoration: 'none' }}>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #0cf, #f0f)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0
          }}>
            Orion CV
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    borderRadius: '40px',
                    background: isActive ? 'rgba(0, 200, 255, 0.2)' : 'transparent',
                    color: isActive ? '#0cf' : '#ccd6f6',
                    transition: 'all 0.2s'
                  }}>
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: '#0cf', fontSize: '0.9rem' }}>{user.email?.split('@')[0]}</span>
              <button onClick={handleLogout} style={{
                background: 'rgba(255,0,0,0.2)',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '30px',
                color: '#f00',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <FiLogOut size={16} /> خروج
              </button>
            </div>
          ) : (
            <Link href="/login" style={{
              background: '#0cf',
              border: 'none',
              padding: '0.5rem 1.5rem',
              borderRadius: '30px',
              color: '#000',
              fontWeight: 'bold',
              textDecoration: 'none'
            }}>
              تسجيل الدخول
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{
          background: 'rgba(0,200,255,0.2)',
          border: 'none',
          borderRadius: '30px',
          padding: '0.5rem',
          cursor: 'pointer',
          display: 'none'
        }}>
          {mobileMenuOpen ? <FiX color="#0cf" size={24} /> : <FiMenu color="#0cf" size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          style={{
            position: 'fixed',
            top: '70px',
            left: 0,
            right: 0,
            background: 'rgba(10, 15, 30, 0.95)',
            backdropFilter: 'blur(20px)',
            padding: '1rem',
            zIndex: 99,
            borderBottom: '1px solid rgba(0,200,255,0.2)'
          }}
        >
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  color: '#ccd6f6'
                }}>
                  <Icon size={20} /> {item.label}
                </div>
              </Link>
            );
          })}
        </motion.div>
      )}
    </>
  );
}
