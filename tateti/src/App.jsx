import './App.css'
import { useState } from "react"
import confetti from 'canvas-confetti'
import { Square } from './components/Square.jsx'
import { TURN, WINNER_COMBOS } from './constants.js'
import { WinnerModal } from './components/WinnerModal.jsx'

function App() {
  const [board, setBoard] = useState(()=>{
    const boardStorage = window.localStorage.getItem('board')
    return boardStorage ? JSON.parse(boardStorage) : Array(9).fill(null)
  })
  const [turn, setTurn] = useState(()=>{
    const turnStorage = window.localStorage.getItem('turn');
    return turnStorage ? JSON.parse(turnStorage) : TURN.X
  })

  const [winner, setWinner] = useState(null)

  // CHECKEAR GANADOR
  const checkWinner = (boardToCheck)=>{
    for (const combo of WINNER_COMBOS){
      const [a, b, c] = combo
      if (boardToCheck[a] && boardToCheck[a] === boardToCheck[b] && boardToCheck[a] === boardToCheck[c]){
        return boardToCheck[a]
      }
    }
    return null
  }

  // ACTUALIZAR TABLERO
  const updateBoard = (index)=>{
      if (board[index] || winner) return
      // actualiza el turno
      const newTurn = turn === TURN.X ? TURN.O : TURN.X
      setTurn(newTurn)
      // actualiza el board
      const newBoard = [...board]
      newBoard[index] = turn  
      setBoard(newBoard) 
      // guardar partida
      window.localStorage.setItem('board', JSON.stringify(newBoard))
      window.localStorage.setItem('turn', JSON.stringify(newTurn))
      // revisa ganador
      const newWinner = checkWinner(newBoard)
      if (newWinner){
        setWinner(newWinner)
        confetti()
      } else if (!newBoard.includes(null)){
        setWinner(false)
      }
    }
  
  // RESETEAR JUEGO
  const resetBoard = ()=>{
    setBoard(Array(9).fill(null))
    setWinner(null)
    setTurn(TURN.X)

    window.localStorage.removeItem('board')
    window.localStorage.removeItem('turn')
  }

  return (
    <>
      <main className='w-full h-dvh flex flex-col bg-amber-500 items-center justify-center'>
        <section className='grid grid-cols-3 gap-2 bg-black/10 p-2 rounded-lg'>
          {
            board.map((_, i)=>(
              <Square 
                key={i}
                index={i}
                isSelected
                updateBoard={updateBoard}
              >
                {board[i]}
              </Square>
            ))
          }
        </section>

        <section className='flex gap-4 mt-4'>
          <Square isSelected={turn === TURN.X} > {TURN.X} </Square>
          <Square isSelected={turn === TURN.O} > {TURN.O} </Square>
        </section>

        <WinnerModal winner={winner} resetBoard={resetBoard}></WinnerModal>
      </main>
    </>
  )
}

export default App