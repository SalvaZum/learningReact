export const getPokemon = ({ url })=>{
    return fetch(url)
      .then(res => {
        if (!res.ok) {
          alert('Pokemon no encontrado')
          throw new Error('Error al cargar pokemon')
        }
        return res.json()
      })
      .then(data =>{
        return data
      })
      .catch(err => console.error(err))
}