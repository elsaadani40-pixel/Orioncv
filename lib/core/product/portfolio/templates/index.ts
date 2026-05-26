import { Portfolio, PortfolioContent } from '../contracts/portfolio.types';
import { modernTemplate } from './modern';

const templates: Record<string, (data: any) => string> = {
  modern: modernTemplate,
  minimal: modernTemplate,
  executive: modernTemplate,
  developer: modernTemplate,
};

export async function renderTemplate(templateId: string, data: { portfolio: Portfolio; content: PortfolioContent }): Promise<string> {
  const fn = templates[templateId];
  if (!fn) throw new Error(`Template ${templateId} not found`);
  return fn(data);
}
