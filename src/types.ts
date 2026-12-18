export type Lang = 'uz' | 'ru' | 'en';
export type Theme = 'dark' | 'minimal';
export type PageId =
  | 'home'
  | 'career-test'
  | 'explore-career'
  | 'academy'
  | 'universities'
  | 'future-plan';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface Career {
  id: string;
  title: LocalizedText;
  category: 'tech' | 'medicine' | 'business' | 'engineering' | 'design';
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  subjects: LocalizedText[];
  avgSalary: string;
  growth: string;
  ieltsTarget: string;
  satTarget: string;
  topUniversities: string[];
  tags: string[];
}

export interface University {
  id: string;
  name: string;
  country: LocalizedText;
  city: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  image: string;
  rank: number;
  acceptanceRate: string;
  ieltsMin: string;
  ieltsNumeric: number;
  satRange: string;
  satNumeric: number;
  tuition: string;
  scholarship: LocalizedText;
  topMajors: string[];
}

export interface TestQuestion {
  id: number;
  question: LocalizedText;
  options: {
    label: LocalizedText;
    weights: Record<'tech' | 'medicine' | 'business' | 'engineering' | 'design', number>;
  }[];
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface AcademyQuestion {
  id: string;
  exam: 'ielts' | 'sat';
  skill: 'reading' | 'listening' | 'math' | 'writing';
  difficulty: Difficulty;
  section: LocalizedText;
  prompt: LocalizedText;
  passage?: LocalizedText;
  audioScript?: string;
  options: string[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface RoadmapTask {
  id: string;
  title: LocalizedText;
  category: string;
  done: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  school: string;
  grade: string;
  targetCareerId: string | null;
  dreamUniversityId: string | null;
  savedUniversityIds: string[];
  ieltsScore: number;
  satScore: number;
  completedAcademyIds: string[];
  roadmap: RoadmapTask[];
  testResultCategory: 'tech' | 'medicine' | 'business' | 'engineering' | 'design' | null;
}
