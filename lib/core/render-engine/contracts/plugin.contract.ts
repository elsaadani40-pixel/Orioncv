import { CVData } from './cv-data.contract';
import { ThemeTokens } from './theme.contract';

/**
 * Layout definition
 */
export interface LayoutDefinition {
  type: 'grid' | 'flex' | 'columns' | 'sidebar';
  columns?: number;
  gap?: number;
  sidebarPosition?: 'left' | 'right';
  order?: string[];
}

/**
 * Section definition
 */
export interface SectionDefinition {
  id: string;
  title?: string;
  visible?: boolean;
  order: number;
  layout?: LayoutDefinition;
}

/**
 * Template Plugin definition
 */
export interface TemplatePlugin {
  id: string;
  name: string;
  description?: string;
  layout: LayoutDefinition;
  sections: SectionDefinition[];
  theme: ThemeTokens;
  rules: PluginRules;
  metadata?: Record<string, any>;
}

export interface PluginRules {
  atsOptimized: boolean;
  photoAllowed: boolean;
  maxPages?: number;
  fontSizeScale?: number;
  customFonts?: string[];
}

export interface PluginRegistry {
  register(plugin: TemplatePlugin): void;
  get(id: string): TemplatePlugin | undefined;
  list(): TemplatePlugin[];
}
