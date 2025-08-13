import { Button } from '@/components/ui/button'

interface ResultsActionsProps {
  onRetakeQuiz: () => void
}

export function ResultsActions({ onRetakeQuiz }: ResultsActionsProps) {
  return (
    <div className="space-y-2">
      <Button 
        onClick={onRetakeQuiz}
        className="w-full font-bold border-4 py-3 text-base"
      >
        Take Quiz Again
      </Button>
    </div>
  )
}
