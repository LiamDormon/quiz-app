import { Badge } from '@/components/ui/badge'
import { useQuizConfig } from '@/stores/useQuizConfig'

interface QuizHeaderProps {
  currentQuestionIndex: number
  totalQuestions: number
  answeredCount: number
}

export function QuizHeader({ currentQuestionIndex, totalQuestions }: QuizHeaderProps) {
  const { config } = useQuizConfig()
  
  return (
    <div className="text-center mb-8">
      <h1 className="text-4xl font-heading text-foreground mb-4">
        {config.title}
      </h1>
      {config.subtitle && (
        <p className="text-lg text-foreground mb-4 opacity-80">
          {config.subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-4">
        <Badge variant="neutral" className="px-3 py-1 shadow-shadow">
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </Badge>
      </div>
    </div>
  )
}
