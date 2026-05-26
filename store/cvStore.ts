import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Experience, Education, Project } from '@/types/cv';

interface CVState {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  setFullName: (name: string) => void;
  setTitle: (title: string) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setLocation: (location: string) => void;
  setSummary: (summary: string) => void;
  setSkills: (skills: string[]) => void;
  addSkill: (skill: string) => void;
  removeSkill: (index: number) => void;
  reorderSkills: (startIndex: number, endIndex: number) => void;
  addExperience: () => void;
  updateExperience: (id: string, field: keyof Experience, value: string) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (startIndex: number, endIndex: number) => void;
  addEducation: () => void;
  updateEducation: (id: string, field: keyof Education, value: string) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (startIndex: number, endIndex: number) => void;
  addProject: () => void;
  updateProject: (id: string, field: keyof Project, value: string) => void;
  removeProject: (id: string) => void;
  reorderProjects: (startIndex: number, endIndex: number) => void;
  reset: () => void;
}

const initialState = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
  skills: [],
  experiences: [],
  education: [],
  projects: [],
};

export const useCVStore = create<CVState>()(
  persist(
    (set) => ({
      ...initialState,
      setFullName: (name) => set({ fullName: name }),
      setTitle: (title) => set({ title }),
      setEmail: (email) => set({ email }),
      setPhone: (phone) => set({ phone }),
      setLocation: (location) => set({ location }),
      setSummary: (summary) => set({ summary }),
      setSkills: (skills) => set({ skills }),
      addSkill: (skill) => set((state) => ({ skills: [...state.skills, skill] })),
      removeSkill: (index) => set((state) => ({ skills: state.skills.filter((_, i) => i !== index) })),
      reorderSkills: (startIndex, endIndex) => set((state) => {
        const newSkills = [...state.skills];
        const [removed] = newSkills.splice(startIndex, 1);
        newSkills.splice(endIndex, 0, removed);
        return { skills: newSkills };
      }),
      addExperience: () => set((state) => ({
        experiences: [...state.experiences, { id: crypto.randomUUID(), title: '', company: '', startDate: '', endDate: '', description: '' }]
      })),
      updateExperience: (id, field, value) => set((state) => ({
        experiences: state.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
      })),
      removeExperience: (id) => set((state) => ({
        experiences: state.experiences.filter(exp => exp.id !== id)
      })),
      reorderExperiences: (startIndex, endIndex) => set((state) => {
        const newExperiences = [...state.experiences];
        const [removed] = newExperiences.splice(startIndex, 1);
        newExperiences.splice(endIndex, 0, removed);
        return { experiences: newExperiences };
      }),
      addEducation: () => set((state) => ({
        education: [...state.education, { id: crypto.randomUUID(), degree: '', institution: '', year: '' }]
      })),
      updateEducation: (id, field, value) => set((state) => ({
        education: state.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
      })),
      removeEducation: (id) => set((state) => ({
        education: state.education.filter(edu => edu.id !== id)
      })),
      reorderEducation: (startIndex, endIndex) => set((state) => {
        const newEducation = [...state.education];
        const [removed] = newEducation.splice(startIndex, 1);
        newEducation.splice(endIndex, 0, removed);
        return { education: newEducation };
      }),
      addProject: () => set((state) => ({
        projects: [...state.projects, { id: crypto.randomUUID(), name: '', description: '', link: '' }]
      })),
      updateProject: (id, field, value) => set((state) => ({
        projects: state.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
      })),
      removeProject: (id) => set((state) => ({
        projects: state.projects.filter(proj => proj.id !== id)
      })),
      reorderProjects: (startIndex, endIndex) => set((state) => {
        const newProjects = [...state.projects];
        const [removed] = newProjects.splice(startIndex, 1);
        newProjects.splice(endIndex, 0, removed);
        return { projects: newProjects };
      }),
      reset: () => set(initialState),
    }),
    { name: 'cv-storage' }
  )
);
