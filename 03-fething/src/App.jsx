import { useEffect, useState } from 'react'
import './App.css'

// ENDPOINTS
const CAT_FACT = 'https://catfact.ninja/fact'

function App() {
  const [count, setCount] = useState(0)
  const [fact, setFact] = useState('')
  const [imgUrl, setImgUrl] = useState('')

  // hook para conseguir el facto
  // [count] para que al cambiar el contador se ejecute
  useEffect(()=>{
    fetch(CAT_FACT) // devuelve una promesa
      .then(res => { // obtiene el resultado, parsea a json y devuelve una promesa
        if (!res.ok) throw new Error('Error al cargar el texto') // 1) maneja error
        return res.json()
      }) 
      .then(data => setFact(data.fact)) // recibe el json
      .catch(err => console.error(err)) // 2) maneja error
  }, [count])

  // segundo hook que depende del primero
  // consigue imagen con las primeras tres palabras
  useEffect(()=>{
    if (!fact) return
    const word = fact.split(' ', 3).join(' ')

    fetch(`https://cataas.com/cat/says/${word}?position=center&font=Impact&fontSize=50&fontColor=%23fff&fontBackground=none`)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar la imagen')
        return res
      })
      .then(data => setImgUrl(data.url))
      .catch(err => console.error(err))
  }, [fact])


  return (
    <main className='p-5'>
      <section style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '10px' }}>
        <h1 className='text-2xl' style={{ marginBottom: '20px' }}>Using fetch</h1>   
        <button 
          style={{ border: '1px solid red', paddingInline: '2rem' }}
          onClick={()=>{setCount(prev=> prev + 1)}}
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
