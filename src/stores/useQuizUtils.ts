import { useQuizStore } from './useQuizStore'
import { useQuizConfig } from './useQuizConfig'

export function useQuizUtils() {
  const store = useQuizStore()
  const config = useQuizConfig()
  const { getQuestionById, getTotalQuestions } = config
  
  const totalQuestions = getTotalQuestions()
  const isFirstQuestion = store.currentQuestionIndex === 0
  const isLastQuestion = store.currentQuestionIndex === totalQuestions - 1
  const hasAnsweredCurrentQuestion = !!store.selectedValue
  const completionPercentage = Math.round(((store.currentQuestionIndex + 1) / totalQuestions) * 100)
  
  // Get question statistics
  const getQuestionStats = () => {
    const answeredQuestions = store.answers.length
    const unansweredQuestions = totalQuestions - answeredQuestions
    const progressPercentage = (answeredQuestions / totalQuestions) * 100
    
    return {
      totalQuestions,
      answeredQuestions,
      unansweredQuestions,
      progressPercentage
    }
  }
  
  // Get answer distribution for analytics
  const getAnswerDistribution = () => {
    const distribution: Record<number, number> = {}
    
    store.answers.forEach(answer => {
      distribution[answer.value] = (distribution[answer.value] || 0) + 1
    })
    
    return distribution
  }
  
  // Check if quiz can be submitted (all questions answered)
  const canSubmitQuiz = () => {
    return store.answers.length === totalQuestions
  }
  
  // Get current question
  const getCurrentQuestion = () => {
    return getQuestionById(store.currentQuestionIndex)
  }

  // Soft reset - only resets quiz progress, keeps current config
  const resetQuizProgress = () => {
    store.resetQuiz()
  }

  // Reset config only - keeps quiz progress but resets to default questions
  const resetConfigOnly = () => {
    config.resetToDefault()
  }
  
  return {
    ...store,
    isFirstQuestion,
    isLastQuestion,
    hasAnsweredCurrentQuestion,
    completionPercentage,
    getQuestionStats,
    getAnswerDistribution,
    canSubmitQuiz,
    getCurrentQuestion,
    totalQuestions,
    resetQuizProgress,
    resetConfigOnly,
    isConfigValid: config.isConfigValid,
    isDefaultConfig: config.isDefaultConfig
  }
}
