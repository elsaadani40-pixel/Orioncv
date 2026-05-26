/**
 * معالج النصوص لتطبيع وتنظيف النصوص العربية والإنجليزية
 */
export class TextNormalizer {
  /**
   * تطبيع النص: أحرف صغيرة، إزالة علامات التشكيل، إزالة علامات الترقيم
   */
  static normalize(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s\u0600-\u06FF]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * استخراج الكلمات المفردة من النص
   */
  static tokenize(text: string): string[] {
    return this.normalize(text).split(/\s+/);
  }

  /**
   * حساب تشابه بسيط بين كلمتين (الاحتواء أو التطابق التام)
   */
  static similarity(word1: string, word2: string): number {
    const w1 = word1.toLowerCase();
    const w2 = word2.toLowerCase();
    if (w1 === w2) return 1.0;
    if (w1.includes(w2) || w2.includes(w1)) return 0.8;
    return 0;
  }
}
