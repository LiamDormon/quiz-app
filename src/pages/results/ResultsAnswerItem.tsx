import { Badge } from '@/components/ui/badge'
import { useQuizConfig } from '@/stores/useQuizConfig'

interface ResultsAnswerItemProps {
  questionIndex: number
  answerValue: number
}

export function ResultsAnswerItem({ questionIndex, answerValue }: ResultsAnswerItemProps) {
  const { getQuestionById } = useQuizConfig()
  
  // Get the label for a given question and answer index
  const getAnswerLabel = (questionIndex: number, answerIndex: number) => {
    const question = getQuestionById(questionIndex)
    const option = question?.options[answerIndex]
    return option?.label || 'Unknown'
  }
  
  // Get the score value for a given question and answer index
  const getAnswerScore = (questionIndex: number, answerIndex: number) => {
    const question = getQuestionById(questionIndex)
    const option = question?.options[answerIndex]
    return option?.value || 0
  }

  const question = getQuestionById(questionIndex)
  
  return (
    <div className="bg-white border-2 border-border rounded-base p-3 shadow-[2px_2px_0px_0px_#000]">
      <h4 className="font-bold text-foreground mb-2 text-left text-sm sm:text-base">
        Q{questionIndex + 1}: {question?.title}
      </h4>
      <div className="flex items-center justify-between">
        <span className="text-foreground bg-yellow-100 px-2 py-1 rounded border-2 border-border font-medium text-xs sm:text-sm">
          {getAnswerLabel(questionIndex, answerValue)}
        </span>
        <Badge variant="neutral" className="border-2 border-border text-xs">
          +{getAnswerScore(questionIndex, answerValue)}
        </Badge>
      </div>
    </div>
  )
}
