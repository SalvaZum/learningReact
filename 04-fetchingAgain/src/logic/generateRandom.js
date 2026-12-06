import { POKEMON_API } from "../constants.js"

// cambiar url segun id aleatorio
export const handleUrlRandom= ({ handleSetUrl })=>{
  const randomNumber = Math.ceil(Math.random() * (151 - 1) + 1)
  const newUrl = POKEMON_API+'/'+randomNumber
  handleSetUrl({ newUrl })
}