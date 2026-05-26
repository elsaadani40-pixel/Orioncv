function escapeHtml(str: string | undefined | null): string {
  if (!str) return '';
  return String(str).replace(/[&<>"']/g, function(m) {
    switch (m) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#039;';
      default: return m;
    }
  });
}

export function modernTemplate({ portfolio, content }: any): string {
  const { hero, about, skills, experience, projects, contact } = content;
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(portfolio.seo?.title || 'My Portfolio')}</title>
  <meta name="description" content="${escapeHtml(portfolio.seo?.description || '')}">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: ${portfolio.theme.mode === 'dark' ? '#0a0f1e' : '#f8f9fa'};
      color: ${portfolio.theme.mode === 'dark' ? '#e0e0e0' : '#1a202c'};
      font-family: 'Inter', -apple-system, sans-serif;
      line-height: 1.6;
    }
    .container { max-width: 1100px; margin: 0 auto; padding: 2rem; }
    .section { margin-bottom: 4rem; }
    .section-title {
      font-size: 2rem;
      margin-bottom: 1.5rem;
      border-bottom: 3px solid ${portfolio.theme.primary};
      display: inline-block;
    }
    .hero { text-align: center; padding: 4rem 0; }
    .hero h1 { font-size: 3rem; }
    .hero p { font-size: 1.2rem; color: ${portfolio.theme.primary}; }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .skill-tag {
      background: ${portfolio.theme.mode === 'dark' ? 'rgba(255,94,89,0.15)' : '#f1f5f9'};
      padding: 0.5rem 1rem;
      border-radius: 40px;
    }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
    .project-card {
      background: ${portfolio.theme.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#fff'};
      border-radius: 1rem;
      padding: 1.5rem;
      border: 1px solid ${portfolio.theme.mode === 'dark' ? 'rgba(255,255,255,0.1)' : '#e2e8f0'};
    }
    footer { text-align: center; padding: 2rem 0; border-top: 1px solid #2d3748; margin-top: 3rem; }
  </style>
  ${portfolio.customCss ? `<style>${portfolio.customCss}</style>` : ''}
</head>
<body>
  <div class="container">
    <section class="section hero">
      <h1>${escapeHtml(hero.name)}</h1>
      <p>${escapeHtml(hero.title)}</p>
      <p>${escapeHtml(hero.bio)}</p>
    </section>
    <section class="section">
      <h2 class="section-title">About</h2>
      <p>${escapeHtml(about.text)}</p>
    </section>
    <section class="section">
      <h2 class="section-title">Skills</h2>
      <div class="skills-grid">
        ${(skills.skills || []).map((s: string) => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')}
      </div>
    </section>
    <section class="section">
      <h2 class="section-title">Experience</h2>
      ${(experience || []).map((exp: any) => `
        <div style="margin-bottom: 1.5rem;">
          <h3>${escapeHtml(exp.title)} @ ${escapeHtml(exp.company)}</h3>
          <p><em>${escapeHtml(exp.period)}</em></p>
          <p>${escapeHtml(exp.description)}</p>
        </div>
      `).join('')}
    </section>
    <section class="section">
      <h2 class="section-title">Projects</h2>
      <div class="projects-grid">
        ${(projects || []).map((proj: any) => `
          <div class="project-card">
            <h3>${escapeHtml(proj.title)}</h3>
            <p>${escapeHtml(proj.description)}</p>
            <div class="skills-grid" style="margin-top: 0.5rem;">
              ${(proj.technologies || []).map((t: string) => `<span class="skill-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank">Live</a>` : ''}
            ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank">GitHub</a>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
    <section class="section">
      <h2 class="section-title">Contact</h2>
      <p>Email: <a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></p>
    </section>
    <footer>
      <p>© ${new Date().getFullYear()} ${escapeHtml(hero.name)}. Built with Orion CV</p>
    </footer>
  </div>
</body>
</html>`;
}
