import { CVMapper } from './lib/resume/core/cv.mapper';
import { RenderEngine } from './lib/resume/engine/render.engine';
import { getTemplate } from './lib/resume/templates/registry';
import { WebRenderer } from './lib/resume/renderer/web';

// بيانات تجريبية
const formData = {
  fullName: 'أحمد محمد',
  title: 'مهندس برمجيات',
  email: 'ahmed@example.com',
  phone: '+123456789',
  location: 'القاهرة، مصر',
  summary: 'مهندس برمجيات ذو خبرة 5 سنوات في تطوير الويب.',
  skills: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  experiences: [
    {
      id: '1',
      title: 'مطور واجهات أمامية',
      company: 'شركة تقنية',
      startDate: '2020-01',
      endDate: '',
      description: 'تطوير تطبيقات React و Next.js.',
    },
  ],
  education: [
    {
      id: '1',
      degree: 'بكالوريوس علوم حاسب',
      institution: 'جامعة القاهرة',
      startDate: '2015',
      endDate: '2019',
      description: '',
    },
  ],
  projects: [],
};

// تحويل البيانات إلى CVData
const cvData = CVMapper.fromFormData(formData);

// اختيار قالب (مثلاً newsweek)
const template = getTemplate('newsweek');
if (!template) throw new Error('Template not found');

// بناء RenderTree
const renderTree = RenderEngine.buildRenderTree(cvData, template);

console.log('✅ RenderTree built successfully');
console.log('Tree structure:', JSON.stringify(renderTree, null, 2).slice(0, 500));

// (اختياري) يمكنك عرض المكونات إذا كان React متاحًا، لكننا لا نستخدم React في هذا الاختبار.
