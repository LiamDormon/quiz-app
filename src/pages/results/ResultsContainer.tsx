import { useMemo } from 'react'
import { useRouter } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useQuizStore } from '@/stores/useQuizStore'
import { useQuizConfig } from '@/stores/useQuizConfig'
import { useQuizUtils } from '@/stores/useQuizUtils'
import { ResultsScore } from './ResultsScore'
import { ResultsAnswersList } from './ResultsAnswersList'
import { ResultsActions } from './ResultsActions'

export function ResultsContainer() {
  const router = useRouter()
  const { answers } = useQuizStore()
  const { getScoreBand, getMaxPossibleScore, getQuestionById } = useQuizConfig()
  const { resetQuizProgress } = useQuizUtils()
  
  // Calculate the actual total score based on the selected options
  const score = useMemo(() => {
    return answers.reduce((sum, answer) => {
      const question = getQuestionById(answer.questionIndex)
      const option = question?.options[answer.value]
      return sum + (option?.value || 0)
    }, 0)
  }, [answers, getQuestionById])

  const maxPossibleScore = getMaxPossibleScore()
  const scorePercentage = maxPossibleScore > 0 ? (score / maxPossibleScore) * 100 : 0
  const scoreBand = getScoreBand(scorePercentage)
  const scoreLabel = scoreBand?.label || "Unknown"

  const handleRetakeQuiz = () => {
    resetQuizProgress()
    router.navigate({ to: '/' })
  }

  return (
    <div className="min-h-screen bg-blue-100 p-2 sm:p-4 relative bg-grid-pattern flex items-center justify-center">
      <div className="w-full max-w-lg mx-auto relative z-10">
        <Card className="w-full shadow-shadow border-2 border-border">
          <CardHeader className="text-center py-4 sm:py-6">
            <CardTitle className="text-2xl sm:text-3xl font-heading text-foreground">
              Quiz Complete!
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4 p-4 sm:p-6">
            <ResultsScore scoreLabel={scoreLabel} score={score} />
            
            <ResultsAnswersList />
            
            <ResultsActions 
              onRetakeQuiz={handleRetakeQuiz}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
