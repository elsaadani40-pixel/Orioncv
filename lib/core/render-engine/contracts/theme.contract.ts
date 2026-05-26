/**
 * Theme tokens for styling
 */
export interface ThemeTokens {
  // Colors
  primary: string;
  accent: string;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
    muted: string;
  };
  border: string;
  // Typography
  fontFamily: {
    heading: string;
    body: string;
  };
  fontSize: {
    heading: number;
    subheading: number;
    body: number;
    small: number;
  };
  // Spacing
  spacing: {
    section: number;
    item: number;
    padding: number;
  };
  // Layout
  borderRadius: number;
  showIcons: boolean;
}

export const defaultTheme: ThemeTokens = {
  primary: '#FF5E59',
  accent: '#FF8C42',
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: {
    primary: '#1F2937',
    secondary: '#4B5563',
    muted: '#9CA3AF',
  },
  border: '#E5E7EB',
  fontFamily: {
    heading: 'Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
  },
  fontSize: {
    heading: 24,
    subheading: 18,
    body: 12,
    small: 10,
  },
  spacing: {
    section: 24,
    item: 16,
    padding: 20,
  },
  borderRadius: 8,
  showIcons: true,
};
