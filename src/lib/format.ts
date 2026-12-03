import type { EducationStage } from '../types/domain';
export const stageName: Record<EducationStage, string> = {
  highschool: 'Explorer · Grades 8–12',
  tertiary: 'Specialist · Higher education / TVET', graduate: 'Innovator · Graduate'
};
export const stageLevel: Record<EducationStage, number> = {
  highschool: 1, tertiary: 2, graduate: 3
};
export const rands = (value: number) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(value);
export const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(s => s[0]?.toUpperCase() || '').join('');
