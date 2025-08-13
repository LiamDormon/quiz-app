export interface QuizOption {
  label: string;
  value: number;
}

export interface QuizQuestion {
  title: string;
  options: QuizOption[];
}

export interface ScoreBand {
  minPercentage: number;
  maxPercentage: number;
  label: string;
  description?: string;
}

export interface QuizConfig {
  title: string;
  subtitle?: string;
  questions: QuizQuestion[];
  scoreBands: ScoreBand[];
}