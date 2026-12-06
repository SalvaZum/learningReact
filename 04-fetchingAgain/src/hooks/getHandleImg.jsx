import { useState, useEffect } from "react"

export function useHandleImg({ urlSpecie }){
  const [habitat, setHabitat] = useState('')

  // hace fetch, si se consiguio el pokemon, y tiene url de especie
  useEffect(()=>{
    if (!urlSpecie) return

    fetch(urlSpecie)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar datos de la especie')
        return res.json()
      })
      .then(data =>{
        setHabitat(data.habitat.name)
      })
      .catch(err => console.error(err))

  }, [urlSpecie])

  return {habitat}
}