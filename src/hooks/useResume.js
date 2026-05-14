import { useResumeStore } from '../store/resumeStore'; export const useResume = () => { const { resumeData, setResumeData } = useResumeStore(); return { resumeData, setResumeData }; };
