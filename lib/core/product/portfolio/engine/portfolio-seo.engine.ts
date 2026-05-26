export class PortfolioSEOEngine {
  static generateMetaTags(seo: { title: string; description: string; keywords?: string[] }): string {
    return `
      <title>${escapeHtml(seo.title)}</title>
      <meta name="description" content="${escapeHtml(seo.description)}" />
      ${seo.keywords ? `<meta name="keywords" content="${seo.keywords.join(', ')}" />` : ''}
      <meta property="og:title" content="${escapeHtml(seo.title)}" />
      <meta property="og:description" content="${escapeHtml(seo.description)}" />
      <meta name="twitter:card" content="summary" />
    `;
  }
}
function escapeHtml(str: string): string {
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}
