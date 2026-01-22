
export interface Option {
  id: string;
  text: string;
  value: string; // The specific trait or keyword associated with this answer
}

export interface Question {
  id: number;
  text: string;
  category: 'personality' | 'technical' | 'workstyle';
  options: Option[];
}

export interface Answer {
  questionId: number;
  questionText: string;
  selectedOptionText: string;
  selectedOptionValue: string;
}

export interface UserProfile {
  name: string;
  yearLevel: string;
  motivation: string; // The "Realistic Reason"
}

export interface CareerRecommendation {
  title: string;
  matchPercentage: number;
  description: string;
  reasoning: string;
  avgSalary: string; // e.g., "₱25k - ₱40k (Entry Level)"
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

export interface SalaryRange {
  metro: string;    // e.g. "₱25k - ₱35k"
  province: string; // e.g. "₱18k - ₱25k"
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
  relatedPathId: string; // ID of another career in the list
  image: string;
}

export type ResourceType = 'Course' | 'Video' | 'Documentation' | 'Practice';

export interface Resource {
  title: string;
  description: string;
  url: string;
  type: ResourceType;
  platform: string; // e.g., "YouTube", "Coursera", "Official Docs"
  careerId: string; // Maps to CareerDetail.id
}
