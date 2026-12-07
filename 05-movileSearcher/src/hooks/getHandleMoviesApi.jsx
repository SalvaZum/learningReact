import { useState, useEffect, useRef } from "react"
import { formatMovies } from "../helpers/formatMovies.js"
import { MOVIES_API } from "../App.jsx"
import { getMovies } from "../helpers/getMovies.js"

export function useHandleMoviesApi({ search }){
  const [movies, setMovies] = useState()
  const previousSearch = useRef('')
  // obtener datos de api
  useEffect(()=>{
    if (!search) return
    if (previousSearch.current === search) return console.log('es lo mismo')

    const URL = MOVIES_API+search
    
    getMovies({ URL })
      .then(data=>{
        const moviesFormated = formatMovies({ moviesToFormat: data })    
        setMovies(moviesFormated)
      })
    
  }, [search])

  return { movies }
}