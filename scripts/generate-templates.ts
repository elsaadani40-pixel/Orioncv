import fs from 'fs';
import path from 'path';

const TEMPLATES_DIR = path.join(process.cwd(), 'lib/resume/templates');
const SECTION_IDS = ['header', 'skills', 'experience', 'education', 'projects'];
const SECTION_TITLES = {
  header: null,
  skills: ['Skills', 'Core Competencies', 'Technical Skills', 'Expertise'],
  experience: ['Experience', 'Work History', 'Professional Experience', 'Employment'],
  education: ['Education', 'Academic Background', 'Qualifications'],
  projects: ['Projects', 'Portfolio', 'Key Projects', 'Side Projects'],
};
const STYLES = ['modern', 'executive', 'creative', 'minimal', 'tech'];

function generateUniqueId(base: string, index: number): string {
  return `${base}-${index}`;
}

function generateTemplate(index: number): { id: string; name: string; sections: any[] } {
  // اختيار ترتيب عشوائي للأقسام (ولكن ثابت لكل قالب)
  const shuffled = [...SECTION_IDS];
  // shuffle deterministic based on index
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = (index + i) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const sections = shuffled.map(sectionId => {
    const titlesList = SECTION_TITLES[sectionId as keyof typeof SECTION_TITLES];
    let title = null;
    if (titlesList) {
      const titleIndex = (index + SECTION_IDS.indexOf(sectionId)) % titlesList.length;
      title = titlesList[titleIndex];
    }
    return { id: sectionId, dataPath: sectionId, title };
  });

  const styleName = STYLES[index % STYLES.length];
  const name = `${styleName.charAt(0).toUpperCase() + styleName.slice(1)} ${index + 1}`;
  const id = generateUniqueId(styleName, index + 1);

  return { id, name, sections };
}

function writeTemplateFile(template: { id: string; name: string; sections: any[] }) {
  const content = `import { Template } from '../engine/types';

export const ${template.id}Template: Template = {
  id: '${template.id}',
  name: '${template.name}',
  sections: ${JSON.stringify(template.sections, null, 2)},
};
`;
  const filePath = path.join(TEMPLATES_DIR, `${template.id}.template.ts`);
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`✅ Created template: ${template.id}`);
}

// حذف القوالب القديمة غير المرغوب فيها؟ لا، سنبقي الموجودة ونضيف الجديدة.
// لكننا سنقوم بإنشاء 47 قالباً جديداً (بالإضافة إلى newsweek و modern).
const EXISTING_COUNT = 2;
const TOTAL_DESIRED = 50;
const NEW_COUNT = TOTAL_DESIRED - EXISTING_COUNT;

console.log(`Generating ${NEW_COUNT} new templates...`);

for (let i = 1; i <= NEW_COUNT; i++) {
  const template = generateTemplate(i);
  writeTemplateFile(template);
}

console.log('All templates generated successfully!');
