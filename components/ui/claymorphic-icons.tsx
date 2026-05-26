import React from 'react';

const iconFilters = (
  <defs>
    <filter id="clay-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000000" floodOpacity="0.25" />
      <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.1" />
    </filter>
  </defs>
);

export function ResumeBuilder3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="25" y="15" width="70" height="90" rx="16" fill="url(#blueGrad)" filter="url(#clay-shadow)" />
      <rect x="40" y="45" width="40" height="8" rx="4" fill="#93C5FD" />
      <rect x="40" y="60" width="30" height="8" rx="4" fill="#BFDBFE" />
      <circle cx="80" cy="80" r="14" fill="#FBBF24" />
      <path d="M80 72L82.5 77H87.5L83.5 80.5L85 85.5L80 82.5L75 85.5L76.5 80.5L72.5 77H77.5L80 72Z" fill="white" />
      <defs>
        <linearGradient id="blueGrad" x1="25" y1="15" x2="95" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CoverLetter3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="20" y="25" width="80" height="70" rx="16" fill="url(#cyanGrad)" filter="url(#clay-shadow)" />
      <path d="M20 35L60 65L100 35" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="90" cy="35" r="10" fill="#FBBF24" />
      <defs>
        <linearGradient id="cyanGrad" x1="20" y1="25" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" /><stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Templates3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="30" y="25" width="65" height="80" rx="12" fill="#E2E8F0" />
      <rect x="25" y="20" width="65" height="80" rx="12" fill="#94A3B8" />
      <rect x="20" y="15" width="65" height="80" rx="12" fill="url(#purpleGrad)" filter="url(#clay-shadow)" />
      <rect x="32" y="35" width="40" height="6" rx="3" fill="#DDD6FE" />
      <rect x="32" y="50" width="30" height="6" rx="3" fill="#EDE9FE" />
      <defs>
        <linearGradient id="purpleGrad" x1="20" y1="15" x2="85" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" /><stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Resignation3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="25" y="15" width="70" height="90" rx="16" fill="url(#grayGrad)" filter="url(#clay-shadow)" />
      <rect x="40" y="45" width="40" height="8" rx="4" fill="#94A3B8" />
      <circle cx="80" cy="30" r="14" fill="#EF4444" />
      <path d="M74 24L86 36M86 24L74 36" stroke="white" strokeWidth="4" strokeLinecap="round" />
      <defs>
        <linearGradient id="grayGrad" x1="25" y1="15" x2="95" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" /><stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MobileApp3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="35" y="15" width="50" height="90" rx="16" fill="url(#pinkGrad)" filter="url(#clay-shadow)" />
      <rect x="40" y="22" width="40" height="68" rx="10" fill="#000" />
      <circle cx="60" cy="95" r="4" fill="white" />
      <defs>
        <linearGradient id="pinkGrad" x1="35" y1="15" x2="85" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" /><stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Examples3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="20" y="20" width="35" height="35" rx="8" fill="url(#emeraldGrad)" filter="url(#clay-shadow)" />
      <rect x="65" y="20" width="35" height="35" rx="8" fill="url(#emeraldGrad)" filter="url(#clay-shadow)" />
      <rect x="20" y="65" width="35" height="35" rx="8" fill="url(#emeraldGrad)" filter="url(#clay-shadow)" />
      <rect x="65" y="65" width="35" height="35" rx="8" fill="url(#emeraldGrad)" filter="url(#clay-shadow)" />
      <defs>
        <linearGradient id="emeraldGrad" x1="0" y1="0" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" /><stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Ats3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <circle cx="60" cy="60" r="45" fill="url(#darkGrad)" filter="url(#clay-shadow)" />
      <circle cx="60" cy="60" r="35" stroke="#10B981" strokeWidth="8" strokeDasharray="160 60" />
      <text x="60" y="68" fill="white" fontSize="24" fontWeight="bold" textAnchor="middle">65</text>
      <defs>
        <linearGradient id="darkGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1F2937" /><stop offset="100%" stopColor="#111827" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Website3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="20" y="25" width="80" height="70" rx="14" fill="url(#indigoGrad)" filter="url(#clay-shadow)" />
      <circle cx="32" cy="35" r="3" fill="#EF4444" />
      <circle cx="40" cy="35" r="3" fill="#FBBF24" />
      <circle cx="48" cy="35" r="3" fill="#10B981" />
      <rect x="30" y="50" width="60" height="30" rx="6" fill="white" fillOpacity="0.2" />
      <defs>
        <linearGradient id="indigoGrad" x1="20" y1="25" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" /><stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Proofreading3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <rect x="25" y="15" width="70" height="90" rx="16" fill="url(#violetGrad)" filter="url(#clay-shadow)" />
      <path d="M45 65L55 75L75 45" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="violetGrad" x1="25" y1="15" x2="95" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" /><stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CareerMap3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <path d="M20 30L50 15L70 30L100 15V90L70 105L50 90L20 105V30Z" fill="url(#amberGrad)" filter="url(#clay-shadow)" />
      <circle cx="60" cy="55" r="10" fill="#EF4444" />
      <circle cx="60" cy="55" r="4" fill="white" />
      <defs>
        <linearGradient id="amberGrad" x1="20" y1="15" x2="100" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" /><stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ReWriter3DIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
      {iconFilters}
      <path d="M30 90L85 35L90 40L35 95L30 90Z" fill="url(#wandBody)" filter="url(#clay-shadow)" />
      <path d="M85 35L95 25L100 30L90 40L85 35Z" fill="#FBBF24" />
      <path d="M20 20L25 25L20 30L15 25L20 20ZM100 90L105 95L100 100L95 95L100 90Z" fill="#FBBF24" />
      <defs>
        <linearGradient id="wandBody" x1="30" y1="95" x2="90" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" /><stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
