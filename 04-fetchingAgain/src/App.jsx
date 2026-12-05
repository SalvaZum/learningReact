import { useEffect, useState } from 'react'
import { Form } from './components/Formulario.jsx'
import { InfoPokemon } from './components/InfoPokemon.jsx'
import { POKEMON_API, FIRST_POKEMON_API } from './constants.js'
import './App.css'

function App() {
  const [inputName, setInputName] = useState('')
  const [url, setUrl] = useState(FIRST_POKEMON_API)

  const [pokemonName, setPokemonName] = useState('')
  const [pokemonImg, setPokemonImg] = useState('')
  const [urlSpecie, setUrlSpecie] = useState('')
  const [habitat, setHabitat] = useState('')

  // cambiar url segun id aleatorio
  const handleUrlRandom= ()=>{
    const randomNumber = Math.ceil(Math.random() * (151 - 1) + 1)
    const newUrl = POKEMON_API+'/'+randomNumber
    setUrl(newUrl)
  }

  // cambiar url segun nombre del input
  const handleSubmit = (e)=>{
    e.preventDefault();
    const newName = inputName.toLocaleLowerCase().trim()
    if (!newName) return

    const newUrl = POKEMON_API+'/'+newName
    setUrl(newUrl)
  }

  // obtenemos la info de un pokemon aleatorio
  useEffect(()=>{
    console.log(url)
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

  return (
    <>
     <main>
        <Form handleUrlRandom={handleUrlRandom} handleSubmit={handleSubmit} setInputName={setInputName} />
        <InfoPokemon pokemonName={pokemonName} pokemonImg={pokemonImg} habitat={habitat} />
     </main>
    </>
  )
}

export default App
