import { PortfolioRepository } from '@/lib/core/product/portfolio/repositories/portfolio.repository';
import { PortfolioRenderEngine } from '@/lib/core/product/portfolio/engine/portfolio-render.engine';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PublicPortfolioPage({ params }: Props) {
  const { slug } = await params;
  
  const portfolio = await PortfolioRepository.findBySlug(slug);
  if (!portfolio || !portfolio.isPublished) notFound();
  
  const content = await PortfolioRepository.getContent(portfolio.id);
  const html = await PortfolioRenderEngine.render(portfolio, content);
  
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
