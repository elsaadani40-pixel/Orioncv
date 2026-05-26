export interface Theme {
  colors: Record<string, string>;
  typography: Record<string, any>;
  spacing: Record<string, string>;
}

export const defaultTheme: Theme = {
  colors: {
    primary: '#FF5E59',
    secondary: '#2C3E50',
    background: '#FFFFFF',
    text: '#1F2937',
    muted: '#6B7280',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: { xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem', xl: '1.25rem', '2xl': '1.5rem' },
    fontWeight: { normal: 400, medium: 500, bold: 700 },
  },
  spacing: { 0: '0', 1: '0.25rem', 2: '0.5rem', 3: '0.75rem', 4: '1rem', 5: '1.25rem', 6: '1.5rem', 8: '2rem', 10: '2.5rem', 12: '3rem' },
};

export class StyleEngine {
  static getStyles(node: { type: string; props: Record<string, any> }): Record<string, string> {
    const styles: Record<string, string> = {};
    if (node.type === 'Text') {
      styles.fontFamily = defaultTheme.typography.fontFamily;
      styles.fontSize = node.props.fontSize || defaultTheme.typography.fontSize.base;
      styles.color = node.props.color || defaultTheme.colors.text;
      if (node.props.bold) styles.fontWeight = 'bold';
    }
    if (node.type === 'Section') {
      styles.marginBottom = defaultTheme.spacing[6];
    }
    return { ...styles, ...node.props.style };
  }
}
