import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useQuizConfigLoader } from '@/hooks/useQuizConfigLoader';
import { useQuizConfig } from '@/stores/useQuizConfig';

interface QuizConfigProviderProps {
  children: ReactNode;
}

export function QuizConfigProvider({ children }: QuizConfigProviderProps) {
  const { config, isLoading, error } = useQuizConfigLoader();
  const { setConfig, resetToDefault, isConfigValid } = useQuizConfig();

  useEffect(() => {
    if (config && !isLoading && !error) {
      // Validate the loaded config before setting it
      const tempConfig = { ...config };
      
      // Create a temporary state to validate
      setConfig(tempConfig);
      
      // If the config is invalid, fall back to defaults
      if (!isConfigValid()) {
        console.warn('Loaded config is invalid, falling back to default configuration');
        resetToDefault();
      }
    } else if (error && !isLoading) {
      // If there's an error loading the config, use defaults
      console.warn('Failed to load quiz configuration, using defaults:', error);
      resetToDefault();
    }
  }, [config, isLoading, error, setConfig, resetToDefault, isConfigValid]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-blue-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-heading text-foreground mb-4">Loading Quiz...</h2>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-blue-100 flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-heading text-foreground mb-4">Using Default Configuration</h2>
          <p className="text-sm text-foreground opacity-80 mb-4">
            Could not load custom configuration: {error}
          </p>
          <p className="text-xs text-foreground opacity-60">
            The quiz will continue with built-in default questions.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
