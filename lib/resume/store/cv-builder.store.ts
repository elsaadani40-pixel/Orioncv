import { create } from 'zustand';
import { CVData } from '../core/cv.types';

interface CVBuilderState {
  cvData: CVData | null;
  selectedTemplateId: string;
  setCVData: (data: CVData) => void;
  setTemplate: (id: string) => void;
}

export const useCVBuilderStore = create<CVBuilderState>((set) => ({
  cvData: null,
  selectedTemplateId: 'newsweek',
  setCVData: (data) => set({ cvData: data }),
  setTemplate: (id) => set({ selectedTemplateId: id }),
}));
