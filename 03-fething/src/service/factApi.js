import { CAT_FACT } from '../constants.js'

export const getRandomFact = ()=>{
    return fetch(CAT_FACT) // devuelve una promesa
      .then(res => { // obtiene el resultado, parsea a json y devuelve una promesa
        if (!res.ok) throw new Error('Error al cargar el texto') // 1) maneja error
        return res.json()
      }) 
      .then(data => { // recibe el json
        const fact = data.fact
        return fact
      })
      .catch(err => console.error(err)) // 2) maneja error
}