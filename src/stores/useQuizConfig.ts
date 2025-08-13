import { create } from 'zustand';
import type { QuizConfig } from '@/config/quiz.config';

// Default fallback configuration
const DEFAULT_QUIZ_CONFIG: QuizConfig = {
  title: "Default Quiz",
  subtitle: "A simple quiz with default questions",
  questions: [
    {
      title: "Welcome to the quiz!",
      options: [
        { label: "I'm ready!", value: 1 },
        { label: "Let's start", value: 1 },
        { label: "Begin quiz", value: 1 },
        { label: "Start now", value: 1 }
      ]
    }
  ],
  scoreBands: [
    {
      minPercentage: 0,
      maxPercentage: 100,
      label: "Quiz Participant",
      description: "Thank you for taking the quiz!"
    }
  ]
};

interface QuizConfigState {
  config: QuizConfig;
  isDefaultConfig: boolean;
  setConfig: (config: QuizConfig) => void;
  resetToDefault: () => void;
  getQuestionById: (index: number) => QuizConfig['questions'][0] | undefined;
  getScoreBand: (percentage: number) => QuizConfig['scoreBands'][0] | undefined;
  getTotalQuestions: () => number;
  getMaxPossibleScore: () => number;
  isConfigValid: () => boolean;
}

export const useQuizConfig = create<QuizConfigState>()((set, get) => ({
  config: DEFAULT_QUIZ_CONFIG,
  isDefaultConfig: true,
  
  setConfig: (config: QuizConfig) => {
    set({ config, isDefaultConfig: false });
  },
  
  resetToDefault: () => {
    set({ 
      config: DEFAULT_QUIZ_CONFIG, 
      isDefaultConfig: true 
    });
  },
  
  getQuestionById: (index: number) => {
    const state = get();
    if (!state.config?.questions || index < 0 || index >= state.config.questions.length) {
      return undefined;
    }
    return state.config.questions[index];
  },
  
  getScoreBand: (percentage: number) => {
    const state = get();
    if (!state.config?.scoreBands) {
      return undefined;
    }
    return state.config.scoreBands.find(
      band => percentage >= band.minPercentage && percentage <= band.maxPercentage
    );
  },
  
  getTotalQuestions: () => {
    const state = get();
    return state.config?.questions?.length || 0;
  },
  
  getMaxPossibleScore: () => {
    const state = get();
    if (!state.config?.questions) {
      return 0;
    }
    return state.config.questions.reduce((total, question) => {
      if (!question?.options || question.options.length === 0) {
        return total;
      }
      const maxOptionValue = Math.max(...question.options.map(option => option.value || 0));
      return total + maxOptionValue;
    }, 0);
  },

  isConfigValid: () => {
    const state = get();
    const config = state.config;
    
    // Check if config exists and has required properties
    if (!config || !config.title || !config.questions || !config.scoreBands) {
      return false;
    }
    
    // Check if questions array is valid
    if (!Array.isArray(config.questions) || config.questions.length === 0) {
      return false;
    }
    
    // Check if all questions have valid structure
    const hasValidQuestions = config.questions.every(question => 
      question && 
      question.title && 
      Array.isArray(question.options) && 
      question.options.length > 0 &&
      question.options.every(option => 
        option && 
        typeof option.label === 'string' && 
        typeof option.value === 'number'
      )
    );
    
    if (!hasValidQuestions) {
      return false;
    }
    
    // Check if scoreBands array is valid
    if (!Array.isArray(config.scoreBands) || config.scoreBands.length === 0) {
      return false;
    }
    
    // Check if all score bands have valid structure
    const hasValidScoreBands = config.scoreBands.every(band => 
      band && 
      typeof band.minPercentage === 'number' && 
      typeof band.maxPercentage === 'number' && 
      typeof band.label === 'string' &&
      band.minPercentage >= 0 &&
      band.maxPercentage <= 100 &&
      band.minPercentage <= band.maxPercentage
    );
    
    return hasValidScoreBands;
  }
}));
