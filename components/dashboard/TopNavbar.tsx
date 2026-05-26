'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiBell, FiUser, FiMenu, FiCommand } from 'react-icons/fi';
import Link from 'next/link';

export function TopNavbar({ onMenuClick, scrolled }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? 'glass-nav shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-full hover:bg-white/10 transition"
            aria-label="Menu"
          >
            <FiMenu size={20} />
          </button>
          <Link href="/" className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
            Orion CV
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full group">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-primary transition" size={18} />
            <input
              type="text"
              placeholder="Search resumes, jobs, insights..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/10 border border-white/10 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 text-sm transition"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 text-xs text-gray-500">
              <FiCommand size={12} /> K
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-white/10 transition relative">
            <FiBell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <button className="px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium hover:bg-primary/30 transition shadow-md">
            Upgrade
          </button>
          <div className="flex items-center gap-1 ml-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-white font-semibold">
              <FiUser size={16} />
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
