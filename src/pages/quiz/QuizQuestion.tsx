import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { QuizQuestion } from '@/config/quiz.config'

interface QuizQuestionProps {
  question: QuizQuestion
  selectedValue: string
  onAnswerSelect: (value: string) => void
}

export function QuizQuestion({ question, selectedValue, onAnswerSelect }: QuizQuestionProps) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-2xl text-center">
          {question.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup 
          value={selectedValue} 
          onValueChange={onAnswerSelect}
          className={`grid gap-4 ${
            question.options.length === 2 
              ? 'grid-cols-1 sm:grid-cols-2' 
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2'
          }`}
        >
          {question.options.map((option, index) => (
            <div 
              key={index} 
              className={`flex items-center space-x-3 border-2 border-border rounded-base p-4 bg-secondary-background transition-all cursor-pointer shadow-shadow hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none ${
                selectedValue === index.toString() 
                  ? 'bg-main text-main-foreground translate-x-boxShadowX translate-y-boxShadowY shadow-none' 
                  : ''
              }`}
              onClick={() => onAnswerSelect(index.toString())}
            >
              <RadioGroupItem 
                value={index.toString()} 
                id={`option-${index}`}
                className="pointer-events-none"
              />
              <Label 
                htmlFor={`option-${index}`}
                className="flex-1 cursor-pointer text-base pointer-events-none"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  )
}
