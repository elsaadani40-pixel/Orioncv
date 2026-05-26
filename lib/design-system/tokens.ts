export const tokens = {
  colors: {
    primary: { 500: '#FF5E59', 600: '#E04E49' },
    semantic: {
      light: {
        bg: 'radial-gradient(circle at 50% 50%, #FFFFFF 0%, #F8FAFC 100%)',
        surface: '#FFFFFF',
        surfaceMuted: '#F1F5F9',
        border: 'rgba(15, 23, 42, 0.08)',
        borderMuted: 'rgba(15, 23, 42, 0.04)',
        textPrimary: '#0F172A',
        textSecondary: '#475569',
        textMuted: '#94A3B8',
      },
      dark: {
        bg: 'radial-gradient(circle at 50% 50%, #0A0A0A 0%, #000000 100%)',
        surface: '#0D0D0D',
        surfaceMuted: '#141414',
        border: 'rgba(255, 255, 255, 0.06)',
        borderMuted: 'rgba(255, 255, 255, 0.03)',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        textMuted: '#475569',
      }
    }
  },
  typography: {
    fontFamily: {
      heading: 'Georgia, "Noto Sans Arabic", serif',
      body: 'Inter, "Noto Sans Arabic", sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    fontSize: { xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem', xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem' }
  },
  spacing: { px: '1px', 1: '0.25rem', 2: '0.5rem', 3: '0.75rem', 4: '1rem', 5: '1.25rem', 6: '1.5rem', 8: '2rem', 10: '2.5rem', 12: '3rem', 16: '4rem' },
  radius: { sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px', full: '9999px' }
} as const;
EOF# 1. تحديث نظام التصميم (Semantic Tokens)
cat > lib/design-system/tokens.ts << 'EOF'
export const tokens = {
  colors: {
    primary: { 500: '#FF5E59', 600: '#E04E49' },
    semantic: {
      light: {
        bg: 'radial-gradient(circle at 50% 50%, #FFFFFF 0%, #F8FAFC 100%)',
        surface: '#FFFFFF',
        surfaceMuted: '#F1F5F9',
        border: 'rgba(15, 23, 42, 0.08)',
        borderMuted: 'rgba(15, 23, 42, 0.04)',
        textPrimary: '#0F172A',
        textSecondary: '#475569',
        textMuted: '#94A3B8',
      },
      dark: {
        bg: 'radial-gradient(circle at 50% 50%, #0A0A0A 0%, #000000 100%)',
        surface: '#0D0D0D',
        surfaceMuted: '#141414',
        border: 'rgba(255, 255, 255, 0.06)',
        borderMuted: 'rgba(255, 255, 255, 0.03)',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        textMuted: '#475569',
      }
    }
  },
  typography: {
    fontFamily: {
      heading: 'Georgia, "Noto Sans Arabic", serif',
      body: 'Inter, "Noto Sans Arabic", sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    fontSize: { xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem', xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem' }
  },
  spacing: { px: '1px', 1: '0.25rem', 2: '0.5rem', 3: '0.75rem', 4: '1rem', 5: '1.25rem', 6: '1.5rem', 8: '2rem', 10: '2.5rem', 12: '3rem', 16: '4rem' },
  radius: { sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px', full: '9999px' }
} as const;
