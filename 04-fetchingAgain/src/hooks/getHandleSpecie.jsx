import { useState, useEffect } from "react"
import { handlePokemonSpecie } from '../logic/getPokemonSpecie.js'

export function useHandleSpecie({ urlSpecie }){
  const [habitat, setHabitat] = useState('')

  // hace fetch, si se consiguio el pokemon, y tiene url de especie
  useEffect(()=>{
    if (!urlSpecie) return

    handlePokemonSpecie({ urlSpecie })
      .then(habitatName =>{
        if(!habitatName) return
        setHabitat(habitatName)
      })
    

  }, [urlSpecie])

  return {habitat}
}