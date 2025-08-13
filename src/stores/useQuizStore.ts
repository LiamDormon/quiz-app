import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface Answer {
  questionIndex: number
  value: number
}

interface QuizState {
  // State
  currentQuestionIndex: number
  answers: Answer[]
  selectedValue: string
  
  // Actions
  setCurrentQuestionIndex: (index: number) => void
  setSelectedValue: (value: string) => void
  saveAnswer: (questionIndex: number, value: number) => void
  goToNextQuestion: () => void
  goToPreviousQuestion: () => void
  resetQuiz: () => void
  getTotalScore: () => number
  getAnswerForCurrentQuestion: () => Answer | undefined
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentQuestionIndex: 0,
      answers: [],
      selectedValue: '',
      
      // Actions
      setCurrentQuestionIndex: (index: number) => {
        set({ currentQuestionIndex: index })
        
        // Update selected value based on the answer for this question
        const state = get()
        const answer = state.answers.find(a => a.questionIndex === index)
        set({ selectedValue: answer ? answer.value.toString() : '' })
      },
      
      setSelectedValue: (value: string) => {
        set({ selectedValue: value })
      },
      
      saveAnswer: (questionIndex: number, value: number) => {
        set((state) => {
          const newAnswers = state.answers.filter(a => a.questionIndex !== questionIndex)
          newAnswers.push({ questionIndex, value })
          return { answers: newAnswers }
        })
      },
      
      goToNextQuestion: () => {
        const state = get()
        if (state.currentQuestionIndex < Number.MAX_SAFE_INTEGER) { // We'll check bounds in component
          state.setCurrentQuestionIndex(state.currentQuestionIndex + 1)
        }
      },
      
      goToPreviousQuestion: () => {
        const state = get()
        if (state.currentQuestionIndex > 0) {
          state.setCurrentQuestionIndex(state.currentQuestionIndex - 1)
        }
      },
      
      resetQuiz: () => {
        set({
          currentQuestionIndex: 0,
          answers: [],
          selectedValue: ''
        })
      },
      
      getTotalScore: () => {
        const state = get()
        return state.answers.reduce((sum, answer) => sum + answer.value, 0)
      },
      
      getAnswerForCurrentQuestion: () => {
        const state = get()
        return state.answers.find(a => a.questionIndex === state.currentQuestionIndex)
      }
    }),
    {
      name: 'quiz-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
      partialize: (state) => ({
        currentQuestionIndex: state.currentQuestionIndex,
        answers: state.answers,
        selectedValue: state.selectedValue
      }),
    }
  )
)
