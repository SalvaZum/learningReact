import { create } from "zustand";
import { persist } from "zustand/middleware"
import { fetchQuestions } from "../services/fetchQuestions";
import type { State } from "../types";

export const useQuestionsStore = create<State>()(persist((set, get)=>({
  questions: [],
  currentQuestion: 0,

  getAllQuestions: ()=>{
    fetchQuestions().then((data) => set(({ questions: data }) ))
  },
  selectUserAnswer: (idSelectedAnswer)=>{
    const { questions, currentQuestion } = get() 
    const questionInfo = questions[currentQuestion]

    const isCorrect = questionInfo.idCorrectAnswer === idSelectedAnswer
    
    set(state => ({
      questions: state.questions.map((question, index) =>
        index === currentQuestion
          ? { ...question, idUserSelectedAnswer: idSelectedAnswer, isCorrectAnswer: isCorrect }
          : question
      )
    }))
  },
  goToNextQuestion: ()=>{
    const { currentQuestion, questions } = get()

    const isLast = currentQuestion === questions.length
    if (isLast) return 

    set((state)=>({ currentQuestion: state.currentQuestion + 1 }))
  },
  goToPreviousQuestion: ()=>{
    const { currentQuestion } = get()

    const isFirst = currentQuestion === 0
    if (isFirst) return 

    set((state)=>({ currentQuestion: state.currentQuestion - 1 }))
  },
  reset: () => {
    set({ questions: [], currentQuestion: 0 })
  }
}), {
  name: 'questions'
}))
