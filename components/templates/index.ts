// هذا الملف يدير جميع القوالب ويمكنك إضافة قوالب جديدة بسهولة
import Template1 from './Template1';
import Template2 from './Template2';
import Template3 from './Template3';
import Template4 from './Template4';
import Template5 from './Template5';

// تعريف القوالب مع البيانات الوصفية
export const templatesList = [
  {
    id: 1,
    name: 'إبداعي نيون',
    nameEn: 'Neon Creative',
    category: 'modern',
    previewImage: '/previews/template1.jpg', // يمكن إضافة صور مصغرة لاحقاً
    colors: { primary: '#0cf', secondary: '#f0f', background: '#0a0f1e' },
    description: 'تصميم جريء بألوان النيون، مناسب للمجالات الإبداعية والتقنية',
    suitableFor: ['startups', 'tech', 'creative', 'design']
  },
  {
    id: 2,
    name: 'كلاسيكي أنيق',
    nameEn: 'Elegant Classic',
    category: 'professional',
    previewImage: '/previews/template2.jpg',
    colors: { primary: '#2c3e50', secondary: '#bdc3c7', background: '#ffffff' },
    description: 'تصميم نظيف واحترافي، مناسب للشركات الكبرى والمجالات التقليدية',
    suitableFor: ['corporate', 'finance', 'law', 'management']
  },
  {
    id: 3,
    name: 'تقني بسيط',
    nameEn: 'Tech Minimal',
    category: 'modern',
    previewImage: '/previews/template3.jpg',
    colors: { primary: '#27ae60', secondary: '#2ecc71', background: '#1a1a2e' },
    description: 'تصميم بسيط ومرتب مع لمسات خضراء، مثالي للمهندسين والمطورين',
    suitableFor: ['software', 'engineering', 'data', 'it']
  },
  {
    id: 4,
    name: 'عصري فاخر',
    nameEn: 'Luxury Modern',
    category: 'premium',
    previewImage: '/previews/template4.jpg',
    colors: { primary: '#9b59b6', secondary: '#e74c3c', background: '#fdfefe' },
    description: 'تصميم فاخر بألوان راقية، مناسب للمناصب القيادية والتنفيذية',
    suitableFor: ['executive', 'director', 'c-level', 'consultant']
  },
  {
    id: 5,
    name: 'ميني مال نظيف',
    nameEn: 'Clean Minimal',
    category: 'professional',
    previewImage: '/previews/template5.jpg',
    colors: { primary: '#3498db', secondary: '#ecf0f1', background: '#ffffff' },
    description: 'تصميم نظيف للغاية مع مساحات بيضاء، مناسب لجميع المجالات',
    suitableFor: ['general', 'fresh-graduate', 'marketing', 'sales']
  }
];

// مكونات القوالب (ستتم إضافتها تباعاً)
import Template1Comp from './Template1';
import Template2Comp from './Template2';
import Template3Comp from './Template3';
import Template4Comp from './Template4';
import Template5Comp from './Template5';

export const templateComponents = {
  1: Template1Comp,
  2: Template2Comp,
  3: Template3Comp,
  4: Template4Comp,
  5: Template5Comp,
};

// دالة مساعدة للحصول على قالب معين
export const getTemplate = (id: number) => templateComponents[id as keyof typeof templateComponents];

// دالة للحصول على قوالب حسب الفئة
export const getTemplatesByCategory = (category: string) => {
  return templatesList.filter(t => t.category === category);
};
