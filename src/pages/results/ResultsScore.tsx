import { Badge } from '@/components/ui/badge'

interface ResultsScoreProps {
  scoreLabel: string
  score: number
}

export function ResultsScore({ scoreLabel, score }: ResultsScoreProps) {
  return (
    <div className="bg-secondary-background border-4 border-border rounded-base p-4 sm:p-6 shadow-[6px_6px_0px_0px_#000]">
      <h2 className="text-lg sm:text-xl font-heading text-foreground mb-3 sm:mb-4">You are a:</h2>
      <Badge variant="default" className="text-xl sm:text-2xl md:text-3xl font-black py-3 sm:py-4 px-6 sm:px-8 border-4 border-border shadow-[4px_4px_0px_0px_#000]">
        {scoreLabel}
      </Badge>
      <div className="mt-4 pt-3 border-t-4 border-border">
        <p className="text-base sm:text-lg font-bold text-foreground mb-2">Score:</p>
        <Badge variant="neutral" className="text-lg sm:text-xl font-bold py-2 px-4 sm:px-6 border-2 border-border">
          {score} points
        </Badge>
      </div>
    </div>
  )
}
