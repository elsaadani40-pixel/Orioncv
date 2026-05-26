import { useEffect, useRef } from 'react';
import { useCVStore } from '@/store/cvStore';
import { useCVBuilderStore } from '@/lib/resume/store/cv-builder.store';
import { CVMapper } from '@/lib/resume/core/cv.mapper';
import { debounce } from '../utils/debounce';

export function useCVSync() {
  const formData = useCVStore((state) => ({
    fullName: state.fullName,
    title: state.title,
    email: state.email,
    phone: state.phone,
    location: state.location,
    summary: state.summary,
    skills: state.skills,
    experiences: state.experiences,
    education: state.education,
    projects: state.projects,
  }));

  const setCVData = useCVBuilderStore((state) => state.setCVData);
  const debouncedSync = useRef(
    debounce((data: typeof formData) => {
      const cvData = CVMapper.fromFormData({
        fullName: data.fullName,
        title: data.title,
        email: data.email,
        phone: data.phone,
        location: data.location,
        summary: data.summary,
        skills: data.skills,
        experiences: data.experiences,
        education: data.education,
        projects: data.projects,
      });
      setCVData(cvData);
    }, 300)
  ).current;

  useEffect(() => {
    debouncedSync(formData);
  }, [formData, debouncedSync]);
}
