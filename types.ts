export interface SkillGap {
  skill: string;
  recommendation: string; // How to acquire it
}

export interface ResumeAnalysis {
  score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestionsToAdd: string[];
  suggestionsToRemove: string[];
  recommendedRoles: string[];
  enhancedSummary: string; // The "Rebuilt" part
  refinedExperience: string[]; // Specific bullet point rewrites
  skillGaps: SkillGap[]; // NEW: Critical missing skills with advice
}

export interface RoadmapStep {
  title: string;
  duration: string;
  description: string;
  skillsToAcquire: string[];
}

export interface CourseRecommendation {
  platform: string;
  courseName: string;
  relevance: string;
}

export interface CareerPlan {
  goal: string;
  feasibilityScore: number; // 0-100
  roadmap: RoadmapStep[];
  recommendedCourses: CourseRecommendation[];
  strategyGuide: string;
}

export enum AppView {
  INPUT = 'INPUT',
  DASHBOARD = 'DASHBOARD',
  ROADMAP = 'ROADMAP',
}