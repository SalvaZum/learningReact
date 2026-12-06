import { useState } from 'react'
import { Form } from './components/Formulario.jsx'
import { InfoPokemon } from './components/InfoPokemon.jsx'
import { FIRST_POKEMON_API } from './constants.js'
import { useSubmitForm } from './hooks/getSubmitForm.jsx'
import { useHandlePokemon } from './hooks/getHandlePokemon.jsx'
import { useHandleSpecie } from './hooks/getHandleSpecie.jsx'
import './App.css'

function App() {
  const [url, setUrl] = useState(FIRST_POKEMON_API)
  // funcion para cambiar url (y no pasar la funcion en vez del setter)
  const handleSetUrl = ({ newUrl })=>{
    setUrl(newUrl)
  }
  // Custom hooks
  const { handleSubmit, handleInputName } = useSubmitForm({ handleSetUrl })
  const { pokemonName, pokemonImg, urlSpecie } = useHandlePokemon({ url })
  const { habitat } = useHandleSpecie({ urlSpecie })

  return (
    <>
     <main>
        <Form handleSetUrl={handleSetUrl} handleSubmit={handleSubmit} handleInputName={handleInputName} />
        <InfoPokemon pokemonName={pokemonName} pokemonImg={pokemonImg} habitat={habitat} />
     </main>
    </>
  )
}

export default App
