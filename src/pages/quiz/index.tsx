import { useRouter } from '@tanstack/react-router'
import { QuizHeader } from './QuizHeader'
import { QuizProgressBar } from './QuizProgressBar'
import { QuizQuestion } from './QuizQuestion'
import { QuizNavigation } from './QuizNavigation'
import { useQuizUtils } from '../../stores/useQuizUtils'

export function QuizPage() {
  const router = useRouter()
  const {
    currentQuestionIndex,
    answers,
    selectedValue,
    setSelectedValue,
    saveAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    isFirstQuestion,
    isLastQuestion,
    getCurrentQuestion,
    totalQuestions
  } = useQuizUtils()

  const currentQuestion = getCurrentQuestion()

  const handleAnswerSelect = (value: string) => {
    setSelectedValue(value)
    
    // Save the answer to the store
    const numericValue = parseInt(value)
    saveAnswer(currentQuestionIndex, numericValue)
  }

  const handleNextQuestion = () => {
    if (!isLastQuestion) {
      goToNextQuestion()
    }
  }

  const handlePreviousQuestion = () => {
    if (!isFirstQuestion) {
      goToPreviousQuestion()
    }
  }

  const submitQuiz = () => {
    // Navigate to results page - data will be read from the store
    router.navigate({
      to: '/results'
    })
  }

  // Don't render anything if the current question is not found
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-blue-100 p-4 relative bg-grid-pattern">
        <div className="container mx-auto max-w-4xl py-8 relative z-10">
          <div className="text-center">
            <p>Loading quiz...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-blue-100 p-4 relative bg-grid-pattern">
      <div className="container mx-auto max-w-4xl py-8 relative z-10">
        <QuizHeader 
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          answeredCount={answers.length}
        />

        <QuizProgressBar 
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
        />

        <QuizQuestion 
          question={currentQuestion}
          selectedValue={selectedValue}
          onAnswerSelect={handleAnswerSelect}
        />

        <QuizNavigation 
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          selectedValue={selectedValue}
          onPrevious={handlePreviousQuestion}
          onNext={handleNextQuestion}
          onSubmit={submitQuiz}
        />
      </div>
    </div>
  )
}
