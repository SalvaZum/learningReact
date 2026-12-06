export const handlePokemonSpecie = ({ urlSpecie })=>{
    return fetch(urlSpecie)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar datos de la especie')
        return res.json()
      })
      .then(data =>{
        return data.habitat.name
      })
      .catch(err => console.error(err))
}