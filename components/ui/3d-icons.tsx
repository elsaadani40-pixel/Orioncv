export function Document3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="docBg" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <filter id="clayShadow" x="-10%" y="-10%" width="130%" height="130%" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1E3A8A" floodOpacity="0.4" />
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.15" />
        </filter>
        <linearGradient id="foldGrad" x1="75" y1="15" x2="105" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <path d="M15 25C15 19.4772 19.4772 15 25 15H75L105 45V95C105 100.523 100.523 105 95 105H25C19.4772 105 15 100.523 15 95V25Z" fill="url(#docBg)" filter="url(#clayShadow)" />
      <path d="M75 15V35C75 40.5228 79.4772 45 85 45H105L75 15Z" fill="url(#foldGrad)" />
      <rect x="30" y="55" width="45" height="8" rx="4" fill="#60A5FA" opacity="0.9" />
      <rect x="30" y="70" width="60" height="8" rx="4" fill="#93C5FD" opacity="0.8" />
      <rect x="30" y="85" width="35" height="8" rx="4" fill="#FF5E59" opacity="0.9" />
    </svg>
  );
}

export function Rocket3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rocketBody" x1="45" y1="20" x2="75" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5E59" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
        <linearGradient id="fireGrad" x1="50" y1="85" x2="70" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <filter id="rocketShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#B91C1C" floodOpacity="0.35" />
        </filter>
      </defs>
      <path d="M50 85C50 85 45 100 60 105C75 100 70 85 70 85H50Z" fill="url(#fireGrad)" filter="url(#rocketShadow)" />
      <path d="M60 15C60 15 45 40 45 70C45 78.2843 51.7157 85 60 85C68.2843 85 75 78.2843 75 70C75 40 60 15 60 15Z" fill="url(#rocketBody)" filter="url(#rocketShadow)" />
      <path d="M45 65C35 68 30 80 30 80C30 80 42 80 45 75V65Z" fill="#F97316" />
      <path d="M75 65C85 68 90 80 90 80C90 80 78 80 75 75V65Z" fill="#F97316" />
      <circle cx="60" cy="48" r="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
    </svg>
  );
}

export function Globe3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="globeGrad" cx="45%" cy="45%" r="55%" fx="35%" fy="35%" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="70%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </radialGradient>
        <filter id="globeShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#064E3B" floodOpacity="0.4" />
        </filter>
        <linearGradient id="ringGrad" x1="15" y1="75" x2="105" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="45" fill="url(#globeGrad)" filter="url(#globeShadow)" />
      <ellipse cx="60" cy="60" rx="45" ry="15" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" />
      <ellipse cx="60" cy="60" rx="15" ry="45" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" />
      <ellipse cx="60" cy="60" rx="55" ry="12" stroke="url(#ringGrad)" strokeWidth="5" transform="rotate(-15, 60, 60)" />
    </svg>
  );
}

export function User3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="userGrad" cx="40%" cy="30%" r="70%" fx="30%" fy="20%" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="70%" stopColor="#7E22CE" />
          <stop offset="100%" stopColor="#4C1D95" />
        </radialGradient>
        <filter id="userShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#4C1D95" floodOpacity="0.4" />
        </filter>
      </defs>
      <circle cx="60" cy="45" r="25" fill="url(#userGrad)" filter="url(#userShadow)" />
      <ellipse cx="60" cy="95" rx="40" ry="25" fill="url(#userGrad)" filter="url(#userShadow)" />
      <circle cx="60" cy="45" r="12" fill="#E9D5FF" opacity="0.3" />
    </svg>
  );
}

export function Settings3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="settingsGrad" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6B7280" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
        <filter id="settingsShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#111827" floodOpacity="0.5" />
        </filter>
      </defs>
      <circle cx="60" cy="60" r="18" fill="url(#settingsGrad)" filter="url(#settingsShadow)" />
      <circle cx="60" cy="60" r="8" fill="#9CA3AF" />
      <path d="M60 25 L60 35 M60 85 L60 95 M35 60 L25 60 M85 60 L95 60 M42 42 L35 35 M78 78 L85 85 M42 78 L35 85 M78 42 L85 35" stroke="#9CA3AF" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Analytics3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="analyticsGrad" x1="20" y1="80" x2="100" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <filter id="analyticsShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#047857" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect x="25" y="70" width="15" height="30" rx="3" fill="url(#analyticsGrad)" filter="url(#analyticsShadow)" />
      <rect x="45" y="50" width="15" height="50" rx="3" fill="url(#analyticsGrad)" filter="url(#analyticsShadow)" />
      <rect x="65" y="30" width="15" height="70" rx="3" fill="url(#analyticsGrad)" filter="url(#analyticsShadow)" />
      <rect x="85" y="55" width="15" height="45" rx="3" fill="url(#analyticsGrad)" filter="url(#analyticsShadow)" />
      <path d="M25 95 L95 95" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Skills3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skillsGrad" x1="30" y1="30" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <filter id="skillsShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#78350F" floodOpacity="0.4" />
        </filter>
      </defs>
      <circle cx="60" cy="50" r="30" fill="url(#skillsGrad)" filter="url(#skillsShadow)" />
      <path d="M60 35 L68 45 L80 42 L72 52 L78 62 L66 58 L60 68 L54 58 L42 62 L48 52 L40 42 L52 45 L60 35Z" fill="#FEF3C7" />
    </svg>
  );
}

export function Experience3DIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="expGrad" x1="20" y1="40" x2="100" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <filter id="expShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#831843" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect x="35" y="45" width="50" height="30" rx="8" fill="url(#expGrad)" filter="url(#expShadow)" />
      <path d="M35 55 L50 65 L65 55" stroke="#FCE7F3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
