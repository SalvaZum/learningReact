import { useState, useEffect } from "react"

export function useHandlePokemon({ url }){
  const [pokemonName, setPokemonName] = useState('')
  const [pokemonImg, setPokemonImg] = useState('')
  const [urlSpecie, setUrlSpecie] = useState('')

  // obtenemos la info de un pokemon aleatorio
  useEffect(()=>{
    fetch(url)
      .then(res => {
        if (!res.ok) {
          alert('Pokemon no encontrado')
          throw new Error('Error al cargar pokemon')
        }
        return res.json()
      })
      .then(data =>{
        setPokemonName(data.name) 
        setPokemonImg(data.sprites.other.home.front_shiny)
        setUrlSpecie(data.species.url)
      })
      .catch(err => console.error(err))
  }, [url])

  return { pokemonName, pokemonImg, urlSpecie }
}