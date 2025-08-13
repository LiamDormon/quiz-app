import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface QuizNavigationProps {
  currentQuestionIndex: number
  totalQuestions: number
  selectedValue: string
  onPrevious: () => void
  onNext: () => void
  onSubmit: () => void
}

export function QuizNavigation({ 
  currentQuestionIndex, 
  totalQuestions, 
  selectedValue, 
  onPrevious, 
  onNext, 
  onSubmit 
}: QuizNavigationProps) {
  const isFirstQuestion = currentQuestionIndex === 0
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1
  const hasSelectedValue = !!selectedValue

  return (
    <div className="flex justify-between items-center">
      <Button 
        onClick={onPrevious}
        disabled={isFirstQuestion}
        variant={"neutral"}
        size="lg"
        className="flex items-center gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </Button>

      {isLastQuestion ? (
        <Button 
          onClick={onSubmit}
          disabled={!hasSelectedValue}
          size="lg"
          className="flex items-center gap-2"
        >
          Submit Quiz
        </Button>
      ) : (
        <Button 
          onClick={onNext}
          disabled={!hasSelectedValue}
          size="lg"
          className="flex items-center gap-2"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      )}
    </div>
  )
}
