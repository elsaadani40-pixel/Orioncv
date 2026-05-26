export const TEMPLATES = {
  modern: 'Modern',
  minimal: 'Minimal',
  executive: 'Executive',
  developer: 'Developer',
};

export class TemplateService {
  static list() {
    return Object.entries(TEMPLATES).map(([id, name]) => ({ id, name }));
  }
}
