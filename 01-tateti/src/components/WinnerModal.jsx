import { Square } from "./Square.jsx"

export const WinnerModal = ({winner, resetBoard})=>{
    if (winner === null) return 

    return(
        <section className='absolute h-dvh w-full flex justify-center items-center backdrop-blur-sm'>
          <div className='bg-slate-800 px-10 py-8 flex flex-col items-center gap-5 rounded-2xl'>
            <h1 className='text-center text-white text-3xl font-bold'>{winner ? 'Ganó:' : 'Empate'}</h1>
            {winner ? (<Square isSelected >{winner}</Square>) : ''}
            <button onClick={resetBoard} className='bg-white/60 px-3 py-2 rounded-full'>Empezar de nuevo</button>
          </div>
        </section>
    )
}