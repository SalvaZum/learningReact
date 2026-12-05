import { useState, useEffect } from "react"

export function useCatImg({ fact }){ // custom hook | use...
  const [imgUrl, setImgUrl] = useState('')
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

  return { imgUrl }
}