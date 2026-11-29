
export type ProgrammingLanguage = 'python' | 'c' | 'java';

export interface TheoryTopic {
  id: string;
  title: string;
  introduction: string;
  keyConcepts: string[];
  syntax: string;
  exampleCode: string;
  codeExplanation: string[];
  practiceId?: string; // Links to a specific PracticeQuestion ID
}

export interface PracticeQuestion {
  id: string;
  title: string;
  description: string;
  type: 'logic' | 'parsons' | 'code';
  difficulty: 'easy' | 'moderate' | 'hard';
  initialCode?: string;
  solution?: string;
  options?: string[]; // for fill in the blanks
  shuffledBlocks?: string[]; // for Parsons drag and drop
  parsonsType?: 'drag-drop' | 'fill-blank';
  testCases?: { input: string; output: string }[];
}

export interface CourseData {
  language: ProgrammingLanguage;
  displayName: string;
  topics: TheoryTopic[];
  practice: PracticeQuestion[];
}

export interface UserProgress {
  completedTopics: string[];
  completedPractice: string[];
  attemptedPractice: string[];
  confidenceScore: number;
  improvementScore: number;
}
