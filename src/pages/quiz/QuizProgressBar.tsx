interface QuizProgressBarProps {
  currentQuestionIndex: number
  totalQuestions: number
}

export function QuizProgressBar({ currentQuestionIndex, totalQuestions }: QuizProgressBarProps) {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100

  return (
    <div className="w-full bg-secondary-background border-2 border-border rounded-base h-6 mb-8 shadow-shadow overflow-hidden">
      <div 
        className="bg-main h-full transition-all duration-500 ease-out relative"
        style={{ width: `${progress}%` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
      </div>
    </div>
  )
}
