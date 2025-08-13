import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { useQuizStore } from '@/stores/useQuizStore'
import { useQuizConfig } from '@/stores/useQuizConfig'
import { ResultsAnswerItem } from './ResultsAnswerItem'

export function ResultsAnswersList() {
  const [isOpen, setIsOpen] = useState(false)
  const { answers } = useQuizStore()
  const { getTotalQuestions } = useQuizConfig()
  
  const totalQuestions = getTotalQuestions()

  return (
    <div className="space-y-3">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="neutral" className="w-full justify-between border-3 border-border shadow-[3px_3px_0px_0px_#000] font-bold py-3 text-sm sm:text-base">
            <span className="font-heading">View Your Answers</span>
            <span className="text-xs sm:text-sm bg-white px-2 py-1 rounded border border-border">
              {isOpen ? '▼' : '▶'} {answers.length}/{totalQuestions}
            </span>
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 mt-3">
          <div className="bg-secondary-background rounded-base border-3 border-border p-3 sm:p-4 shadow-[4px_4px_0px_0px_#000]">
            {answers.length > 0 ? (
              <div className="space-y-3">
                {answers
                  .sort((a, b) => a.questionIndex - b.questionIndex)
                  .map((answer) => (
                    <ResultsAnswerItem
                      key={answer.questionIndex}
                      questionIndex={answer.questionIndex}
                      answerValue={answer.value}
                    />
                  ))}
              </div>
            ) : (
              <p className="text-foreground text-center font-bold text-sm">No answers recorded</p>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
