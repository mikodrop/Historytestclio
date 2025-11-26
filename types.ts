export enum AppStep {
  WELCOME = 'WELCOME',
  REGISTER = 'REGISTER',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface UserData {
  name: string;
  age: string;
  grade: string;
  email: string;
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  OPEN_ENDED = 'OPEN_ENDED'
}

export interface Question {
  id: number;
  text: string;
  type: QuestionType;
  options?: string[]; // Only for MULTIPLE_CHOICE
}

export interface AIAnalysisResult {
  recommendedPath: string;
  matchPercentage: number;
  reasoning: string;
  strengths: string[];
  weaknesses: string[];
  careerProspects: string;
  studyTips: string[];
  universityMajors: string[];
  famousPeople: string[]; // New
  mediaRecommendations: string[]; // New (Books/Movies)
}

export interface TelegramConfig {
  botToken: string;
  adminId: string;
}