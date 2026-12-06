import { useState, useEffect } from "react"
import { getImg } from "../service/imgApi.js"

export function useCatImg({ fact }){ // custom hook | use...
  const [imgUrl, setImgUrl] = useState('')
  // segundo hook que depende del primero
  // consigue imagen con las primeras tres palabras
  useEffect(()=>{
    if (!fact) return
    const word = fact.split(' ', 3).join(' ')

    getImg({ word })
      .then(url => setImgUrl(url))
    
  }, [fact])

  return { imgUrl }
}