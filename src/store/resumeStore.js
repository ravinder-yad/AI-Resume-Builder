import { create } from 'zustand'; export const useResumeStore = create((set) => ({ resumeData: {}, setResumeData: (data) => set({ resumeData: data }) }));
