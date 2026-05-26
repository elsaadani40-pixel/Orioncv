import { SectionRegistry } from './section.registry';
import { CVData } from '../core/cv.types';
import { RenderNode } from './types';

const textNode = (content: string, props: Record<string, unknown> = {}): RenderNode => ({
  type: 'Text',
  props: { content, ...props },
  children: [],
});

const stackNode = (children: RenderNode[], direction = 'vertical', spacing = '8'): RenderNode => ({
  type: 'Stack',
  props: { direction, spacing },
  children,
});

SectionRegistry.register('header', (data: CVData['personal']) => {
  const headerText: RenderNode[] = [textNode(data.fullName, { as: 'h1', fontSize: 20, bold: true })];
  
  if (data.title) {
    headerText.push(textNode(data.title, { fontSize: 14, color: '#FF5E59' }));
  }
  
  const contactParts = [data.email, data.phone, data.location].filter(Boolean);
  if (contactParts.length) {
    headerText.push(textNode(contactParts.join(' | '), { fontSize: 10, color: '#6B7280' }));
  }
  
  const textStack = stackNode(headerText, 'vertical', '4');

  if (data.photo) {
    const photoNode: RenderNode = {
      type: 'Image',
      props: {
        src: data.photo,
        width: 70,
        height: 70,
        style: {
          borderRadius: '9999px',
          border: '2px solid #FF5E59',
          objectFit: 'cover'
        }
      },
      children: []
    };
    return stackNode([photoNode, textStack], 'horizontal', '20');
  }

  return textStack;
}, null);

SectionRegistry.register('skills', (skills: CVData['skills']) => {
  const skillTags = skills.map(skill => textNode(skill.name, { as: 'span', style: { background: '#f1f5f9', padding: '4px 12px', borderRadius: '9999px' } }));
  return { type: 'Grid', props: { columns: 2, gap: '8' }, children: skillTags };
}, 'Skills');

SectionRegistry.register('experience', (experiences: CVData['experience']) => {
  const items = experiences.map(exp => {
    const children = [
      textNode(`${exp.title} @ ${exp.company}`, { bold: true }),
      textNode(`${exp.startDate} - ${exp.endDate || 'present'}`, { fontSize: 10, color: '#6B7280' }),
      textNode(exp.description, { fontSize: 10 }),
    ];
    return stackNode(children, 'vertical', '4');
  });
  return stackNode(items, 'vertical', '16');
}, 'Experience');

SectionRegistry.register('education', (education: CVData['education']) => {
  const items = education.map(edu => {
    const children = [
      textNode(`${edu.degree} - ${edu.institution}`, { bold: true }),
      textNode(`${edu.startDate} - ${edu.endDate || 'present'}`, { fontSize: 10, color: '#6B7280' }),
    ];
    if (edu.description) children.push(textNode(edu.description, { fontSize: 10 }));
    return stackNode(children, 'vertical', '2');
  });
  return stackNode(items, 'vertical', '12');
}, 'Education');

SectionRegistry.register('projects', (projects: CVData['projects']) => {
  if (!projects?.length) return null;
  const items = projects.map(proj => {
    const children = [
      textNode(proj.name, { bold: true }),
      textNode(proj.description, { fontSize: 10 }),
    ];
    if (proj.technologies?.length) children.push(textNode(`Tech: ${proj.technologies.join(', ')}`, { fontSize: 9, color: '#4B5563' }));
    return stackNode(children, 'vertical', '4');
  });
  return stackNode(items, 'vertical', '12');
}, 'Projects');
