import { useState, useEffect } from 'react'
import { getRandomFact } from '../service/factApi.js'

export function useCatFact(){
  const [fact, setFact] = useState('')

  const refreshFact = ()=>{
    getRandomFact() // devuelve Promise
    .then((factText) => {
      setFact(factText) 
    })
    .catch((err) => console.error(err))
  }
  // hook para conseguir el facto
  // [count] para que al cambiar el contador se ejecute
  useEffect(refreshFact, [])

  return { fact, refreshFact }
}