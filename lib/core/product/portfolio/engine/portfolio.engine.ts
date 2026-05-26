import { PortfolioRepository } from '../repositories/portfolio.repository';
import { Portfolio } from '../contracts/portfolio.types';

export class PortfolioEngine {
  static async getOrCreate(userId: string): Promise<Portfolio> {
    let portfolio = await PortfolioRepository.findByUserId(userId);
    if (!portfolio) {
      const slug = await this.generateUniqueSlug(userId);
      portfolio = await PortfolioRepository.create({
        userId,
        slug,
        templateId: 'modern',
        isPublished: false,
        theme: { primary: '#FF5E59', mode: 'dark' },
        seo: { title: 'My Portfolio', description: '' },
      });
      await this.initDefaultContent(portfolio.id);
    }
    return portfolio;
  }

  private static async generateUniqueSlug(userId: string): Promise<string> {
    const suffix = userId.slice(0, 8);
    const base = `portfolio-${suffix}`;
    
    let slug = base;
    let counter = 1;
    
    while (await PortfolioRepository.findBySlug(slug)) {
      slug = `${base}-${counter++}`;
    }
    return slug;
  }

  private static async initDefaultContent(portfolioId: string): Promise<void> {
    const defaultContent = {
      hero: { name: 'اسمك الكريم', title: 'مطور برمجيات / رائد أعمال', bio: 'اكتب نبذة مهنية سريعة عنك هنا...' },
      about: { text: ' Tell your story...' },
      skills: { skills: ['React', 'Next.js', 'TypeScript'] },
      experience: [],
      projects: [],
      contact: { email: 'you@example.com' },
    };
    for (const [section, content] of Object.entries(defaultContent)) {
      await PortfolioRepository.upsertContent(portfolioId, section, content);
    }
  }
}
