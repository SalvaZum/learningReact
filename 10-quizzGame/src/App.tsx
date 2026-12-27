import './App.css'
import { Game } from './components/Game.tsx'
import { useQuestionsStore } from "./store/useQuestionsStore.tsx"

function App() {
  const questions = useQuestionsStore(state => state.questions)
  const getAllQuestions = useQuestionsStore(state => state.getAllQuestions)

  const handleStartClick = ()=>{
    getAllQuestions()
  }

  return (
    <>
      <main className='max-w-500 h-screen text-white bg-gray-900 flex flex-col justify-center items-center'>
        <h1 className='font-bold text-3xl'>React Quizz Game</h1>
        {questions.length === 0 && <button type="button" className='bg-gray-800 p-3 mt-5 rounded-2xl' onClick={handleStartClick}>Comenzar</button> }
        {questions.length !== 0 && <Game />}
      </main>
    </>
  )
}

export default App
