import { useState, useEffect } from "react"
import { getPokemon } from "../logic/getPokemon.js"

export function useHandlePokemon({ url }){
  const [pokemonName, setPokemonName] = useState('')
  const [pokemonImg, setPokemonImg] = useState('')
  const [urlSpecie, setUrlSpecie] = useState('')

  // obtenemos la info de un pokemon aleatorio
  useEffect(()=>{
    getPokemon({ url })
      .then(data=>{
        setPokemonName(data.name) 
        setPokemonImg(data.sprites.other.home.front_shiny)
        setUrlSpecie(data.species.url)
      })

  }, [url])

  return { pokemonName, pokemonImg, urlSpecie }
}