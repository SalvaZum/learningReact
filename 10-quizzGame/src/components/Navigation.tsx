import { useQuestionsStore } from "../store/useQuestionsStore"

export function Navigation(){
  const questions = useQuestionsStore(state => state.questions)
  const currentQuestion = useQuestionsStore(state => state.currentQuestion)
  const goToNextQuestion = useQuestionsStore(state => state.goToNextQuestion)
  const goToPreviousQuestion = useQuestionsStore(state => state.goToPreviousQuestion)
  const reset = useQuestionsStore(state => state.reset)
  
  const isFirts = currentQuestion === 0
  const isLast = currentQuestion === questions.length

  return (
    <div className=''>
      <button disabled={isFirts} className='bg-gray-800 p-2 rounded-2xl mx-1 w-25' onClick={goToPreviousQuestion}>Previous</button>
      <button disabled={isLast} className='bg-gray-800 p-2 rounded-2xl mx-1 w-25' onClick={goToNextQuestion}>Next</button>  
      <button className='bg-gray-800 p-2 rounded-2xl mx-1 w-25' onClick={reset}>Reset</button>
    </div>
  )
}
