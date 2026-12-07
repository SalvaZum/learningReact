export function getMovies({ URL }){
  return fetch(URL)
    .then(res => {
      if (!res.ok) throw new Error('Error al cargar las peliculas')
      return res.json()
    })
    .then(data =>{
      return data.Search
    })
    .catch(err => console.error(err))
}
