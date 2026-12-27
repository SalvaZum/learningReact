export interface Question {
    id: number
    question: string
    options: string[]
    idCorrectAnswer: number
    idUserSelectedAnswer?: number
    isCorrectAnswer?: boolean
}

export interface State{
    questions: Question[]
    currentQuestion: number
    getAllQuestions: () => void
    selectUserAnswer: (id: number) => void
    goToNextQuestion: () => void
    goToPreviousQuestion: () => void
    reset: () => void
}
