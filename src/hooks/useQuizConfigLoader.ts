import { useState, useEffect } from 'react';
import type { QuizConfig } from '@/config/quiz.config';

export function useQuizConfigLoader() {
  const [config, setConfig] = useState<QuizConfig | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const validateConfig = (jsonConfig: any): boolean => {
    // Basic structure validation
    if (!jsonConfig || typeof jsonConfig !== 'object') {
      return false;
    }
    
    // Check required fields
    if (!jsonConfig.title || typeof jsonConfig.title !== 'string') {
      return false;
    }
    
    if (!Array.isArray(jsonConfig.questions) || jsonConfig.questions.length === 0) {
      return false;
    }
    
    if (!Array.isArray(jsonConfig.scoreBands) || jsonConfig.scoreBands.length === 0) {
      return false;
    }
    
    // Validate questions
    for (const question of jsonConfig.questions) {
      if (!question.title || typeof question.title !== 'string') {
        return false;
      }
      
      if (!Array.isArray(question.options) || question.options.length === 0) {
        return false;
      }
      
      for (const option of question.options) {
        if (!option.label || typeof option.label !== 'string') {
          return false;
        }
        
        if (typeof option.value !== 'number') {
          return false;
        }
      }
    }
    
    // Validate score bands
    for (const band of jsonConfig.scoreBands) {
      if (!band.label || typeof band.label !== 'string') {
        return false;
      }
      
      if (typeof band.minPercentage !== 'number' || typeof band.maxPercentage !== 'number') {
        return false;
      }
      
      if (band.minPercentage < 0 || band.maxPercentage > 100 || band.minPercentage > band.maxPercentage) {
        return false;
      }
    }
    
    return true;
  };

  useEffect(() => {
    const loadConfig = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetch('/quiz-config.json');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch config: HTTP ${response.status} ${response.statusText}`);
        }
        
        const jsonConfig = await response.json();
        
        // Validate the config structure
        if (!validateConfig(jsonConfig)) {
          throw new Error('Invalid configuration structure - missing required fields or invalid data types');
        }
        
        setConfig(jsonConfig as QuizConfig);
        setError(null);
      } catch (err) {
        console.error('Failed to load quiz config:', err);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setError(errorMessage);
        setConfig(undefined);
      } finally {
        setIsLoading(false);
      }
    };

    loadConfig();
  }, []);

  const reloadConfig = async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch('/quiz-config.json?t=' + Date.now()); // Cache busting
      
      if (!response.ok) {
        throw new Error(`Failed to reload config: HTTP ${response.status} ${response.statusText}`);
      }
      
      const jsonConfig = await response.json();
      
      if (!validateConfig(jsonConfig)) {
        throw new Error('Reloaded configuration is invalid');
      }
      
      setConfig(jsonConfig as QuizConfig);
      setError(null);
      setIsLoading(false);
      return true;
    } catch (err) {
      console.error('Failed to reload quiz config:', err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setIsLoading(false);
      return false;
    }
  };

  return {
    config,
    isLoading,
    error,
    reloadConfig
  };
}
