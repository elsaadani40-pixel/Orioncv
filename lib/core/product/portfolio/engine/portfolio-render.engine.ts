import { Portfolio, PortfolioContent } from '../contracts/portfolio.types';
import { renderTemplate } from '../templates'; // تعديل المسار الشقيق بدقة

export class PortfolioRenderEngine {
  static async render(portfolio: Portfolio, content: PortfolioContent): Promise<string> {
    const template = await renderTemplate(portfolio.templateId, {
      portfolio,
      content,
    });
    return template;
  }
}
