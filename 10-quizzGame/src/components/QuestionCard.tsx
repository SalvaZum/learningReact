import type { Question } from "../types";
import { getBackgroundColor } from "../services/getBackgroundColor"
import { useQuestionsStore } from "../store/useQuestionsStore"

export function QuestionCard({ question }:{ question: Question }){
  const selectUserAnswer = useQuestionsStore(state => state.selectUserAnswer)
  
  const handleUserAnswer = (id: number)=>()=>{
    selectUserAnswer(id)
  }
  
  return (
    <article className='my-5 rounded-2xl bg-gray-800'>
      <p className='p-5 bg-gray-900/50 font-bold'>{question.question}</p>
      <ul className='p-5 *:my-2 *:p-2 *:border-b *:border-gray-900'>
        {question.options.map((op, index) => {
          const bgColor = getBackgroundColor(question, index)
          
          return (
            <li key={index} className={bgColor}>
              <button 
                className="hover:bg-gray-900/50" 
                disabled={question.idUserSelectedAnswer ? true : false} 
                onClick={handleUserAnswer(index)}
              >
                {op}
              </button>
            </li>
        )})}
      </ul>
    </article>
  )
}
