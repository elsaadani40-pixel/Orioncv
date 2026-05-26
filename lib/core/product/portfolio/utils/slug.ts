export function generateSlug(text: string): string {
  if (!text) return 'untitled';
  return text
    .toLowerCase()
    .trim()
    // تنظيف وحفظ الأحرف اللاتينية، والعربية، والأرقام، والمسافات والشرطات فقط
    .replace(/[^\w\s\u0600-\u06FF-]/g, '')
    // استبدال المسافات والشرطات السفلية بشرطة موحدة لقواعد الـ URL
    .replace(/[\s_]+/g, '-')
    // التأكد من عدم تكرار الشرطات المتجاورة
    .replace(/-+/g, '-');
}
