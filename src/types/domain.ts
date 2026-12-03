export type EducationStage = 'highschool' | 'tertiary' | 'graduate';
export type Interest = 'Technology' | 'Creativity' | 'Science' | 'Helping people' | 'Business' | 'Building & making' | 'Nature' | 'Communication';
export type Strength = 'Problem-solving' | 'Creative thinking' | 'Communication' | 'Leadership' | 'Practical work' | 'Research' | 'Working with people' | 'Organisation';
export interface LearnerProfile {
  name: string; stage: EducationStage; grade: string;
  school: string; interests: Interest[]; strengths: Strength[];
  goal: string; documentName?: string; completedAt: string;
}
export interface Career {
  id: string; title: string; field: string; category: string; icon: string;
  tagline: string; details: string; interests: Interest[]; strengths: Strength[];
  skills: string[]; pathways: string[]; project: string; accent: string;
}
export interface SchoolLearner { id: string; name: string; grade: string; status: 'Active' | 'Invited' | 'Released'; progress: number; career: string; lastActive: string; }
export interface Announcement { id: string; title: string; body: string; }
