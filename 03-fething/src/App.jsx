import { useCatFact } from './hooks/useCatFact.jsx'
import { useCatImg } from './hooks/useCatImg.jsx'
import './App.css'

function App() {
  const { fact, refreshFact } = useCatFact()
  const { imgUrl } = useCatImg({ fact })

  return (
    <main className='p-5'>
      <section style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '10px' }}>
        <h1 className='text-2xl' style={{ marginBottom: '20px' }}>Using fetch</h1>   
        <button 
          style={{ border: '1px solid red', paddingInline: '2rem' }}
          onClick={refreshFact}
        >Again</button>  
      </section> 
      
      <section style={{ display: 'flex', width: '100%' }}>
        {fact && <p style={{ maxWidth: '50%' }}>{fact}</p>}
        {imgUrl && <img style={{ maxWidth: '50%' }} src={imgUrl} alt={`Imagen extraida de una API usando la palabra clave: ${fact.split(' ')[0]}`} />}
      </section>
    </main>
  )
}

export default App
