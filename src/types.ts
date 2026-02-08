
export interface Option {
  id: string;
  text: string;
  value: string;
}

export interface Question {
  id: number;
  text: string;
  category: 'personality' | 'technical' | 'workstyle' | 'interest' | 'values' | 'environment' | 'self_efficacy';
  options: Option[];
}

export type Answer = {
  questionId: number;
  questionText: string;
  selectedOptionText: string;
  selectedOptionValue: string;
};

export interface UserProfile {
  userId: number;
  name: string;
  yearLevel: string;
}

export interface CareerRecommendation {
  title: string;
  matchPercentage: number;
  description: string;
  reasoning: string;
  avgSalaryMetro: string;
  avgSalaryProvince: string;
  difficulty: 'Low' | 'Medium' | 'High';
  skillsNeeded: string[];
}

export interface AnalysisResult {
  recommendations: CareerRecommendation[];
  summary: string;
  unfairAdvantage: {
    title: string;
    description: string;
  };
  roadblockAnalysis: {
    roadblock: string;
    potentialOutcome: string;
  };
}

export interface AssessmentPayload {
  profile: UserProfile;
  answers: Answer[];
}

export interface AssessmentSession {
  id: string;
  createdAt: string;
  payload: AssessmentPayload;
  result: AnalysisResult | null;
}

export interface SalaryRange {
  metro: string;
  province: string;
}

export interface CareerDetail {
  id: string;
  title: string;
  description: string;
  skills: string[];
  salary: {
    entry: SalaryRange;
    midLevel: string;
    seniorLevel: string;
  };
  difficulty: 'Low' | 'Medium' | 'High';
  demand: 'Low' | 'Medium' | 'High' | 'Very High';
  topCompanies: string[];
  responsibilities: string[];
  futurePaths: string[];
  adjacentPaths: string[];
  relatedPathId: string;
  image: string;
}

export type ResourceType = 'Course' | 'Video' | 'Documentation' | 'Practice';

export interface Resource {
  title: string;
  description: string;
  url: string;
  type: ResourceType;
  platform: string;
  careerId: string;
}

export interface CourseTopic {
  id: string;
  name: string;
  summary: string;
  fullContent?: string;
  diagramType?: 'box' | 'flow' | 'hierarchy' | 'image';
  diagramUrl?: string;
  codeExamples?: {
    title: string;
    code: string;
    explanation: string;
  }[];
}

export interface CourseTerm {
  word: string;
  definition: string;
}

export interface CourseModule {
  id: string;
  week: number;
  title: string;
  description: string;
  topics: CourseTopic[];
  mentorPrompt: string;
  phase?: string;
  terms?: CourseTerm[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  difficulty: 'Low' | 'Medium' | 'High';
  description: string;
  modules: CourseModule[];
}
