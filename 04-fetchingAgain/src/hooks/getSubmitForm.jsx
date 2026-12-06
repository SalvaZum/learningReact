import { useState } from "react"
import { POKEMON_API } from "../constants.js"

export function useSubmitForm({ handleSetUrl }){
  const [inputName, setInputName] = useState('')
  // cambiar valor de inputName
  const handleInputName = (e)=>{
    setInputName(e.target.value)
  }

  // cambiar url segun nombre del input
  const handleSubmit = (e)=>{
    e.preventDefault();
    const newName = inputName.toLocaleLowerCase().trim()
    if (!newName) return

    const newUrl = POKEMON_API+'/'+newName
    handleSetUrl({ newUrl })
  }

  return { handleSubmit, handleInputName }
}