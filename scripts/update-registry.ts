import fs from 'fs';
import path from 'path';

const TEMPLATES_DIR = path.join(process.cwd(), 'lib/resume/templates');
const REGISTRY_PATH = path.join(TEMPLATES_DIR, 'registry.ts');

// قراءة جميع ملفات القوالب (باستثناء registry.ts و index.ts)
const files = fs.readdirSync(TEMPLATES_DIR);
const templateFiles = files.filter(f => f.endsWith('.template.ts') && f !== 'newsweek.template.ts' && f !== 'modern.template.ts');

let imports = `import { Template } from '../engine/types';\n\n`;
let registryEntries = `export const templates: Record<string, Template> = {\n`;

for (const file of templateFiles) {
  const templateId = file.replace('.template.ts', '');
  imports += `import { ${templateId}Template } from './${file.replace('.ts', '')}';\n`;
  registryEntries += `  '${templateId}': ${templateId}Template,\n`;
}

registryEntries += `};\n\n`;
registryEntries += `export function getTemplate(id: string): Template | undefined {\n  return templates[id];\n}\n\n`;
registryEntries += `export function getAllTemplates(): Template[] {\n  return Object.values(templates);\n}\n`;

const newContent = imports + '\n' + registryEntries;
fs.writeFileSync(REGISTRY_PATH, newContent, 'utf-8');
console.log(`✅ Registry updated with ${templateFiles.length} templates.`);
