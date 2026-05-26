import { PortfolioRepository } from '../repositories/portfolio.repository';

export class PortfolioPublishEngine {
  static async publish(portfolioId: string): Promise<string> {
    const portfolio = await PortfolioRepository.findById(portfolioId);
    if (!portfolio) throw new Error('Portfolio not found');

    await PortfolioRepository.update(portfolio.id, {
      isPublished: true,
      publishedAt: new Date(),
    });

    return `/portfolio/p/${portfolio.slug}`;
  }
}
