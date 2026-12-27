import { useQuestionsStore } from "../store/useQuestionsStore"
import { QuestionCard } from "./QuestionCard"
import { Navigation } from './Navigation'
import { getAnalitycs } from "../services/getAnalitycs"


export function Game(){
  const questions = useQuestionsStore(state => state.questions)
  const currentQuestion = useQuestionsStore(state => state.currentQuestion)
  const { correct, incorrect, unanswered } = getAnalitycs({ questions })

  const questionInfo = questions[currentQuestion]   

  return (
    (
      <>
        <QuestionCard question={questionInfo} />

        <div className='flex gap-5 my-5'>
          <p>{currentQuestion}/{questions.length}</p>
          <p>✅{correct}</p>  
          <p>❌{incorrect}</p>  
          <p>❓{unanswered}</p>
        </div>

        <Navigation />
      </>
    )
  )
}
