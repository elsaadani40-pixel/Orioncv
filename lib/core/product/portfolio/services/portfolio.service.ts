import { PortfolioEngine } from '../engine/portfolio.engine';
import { PortfolioPublishEngine } from '../engine/portfolio-publish.engine';
import { PortfolioRepository } from '../repositories/portfolio.repository';
import { PortfolioContentSchema } from '../contracts/portfolio.schema';

export class PortfolioService {
  static async getPortfolio(userId: string) {
    return await PortfolioEngine.getOrCreate(userId);
  }

  static async updateContent(portfolioId: string, section: string, content: any) {
    // Validate
    const schema = PortfolioContentSchema.shape[section as keyof typeof PortfolioContentSchema.shape];
    if (schema) {
      schema.parse(content);
    }
    await PortfolioRepository.upsertContent(portfolioId, section, content);
  }

  static async publish(userId: string) {
    const portfolio = await PortfolioEngine.getOrCreate(userId);
    return await PortfolioPublishEngine.publish(portfolio.id);
  }
}
