// formateamos los datos de la api a al estandar de la app
// si se cambia de api, solo se actualizan aqui los datos
export const formatMovies = ({ moviesToFormat }) => {
  return moviesToFormat.map((movie)=>(
    {
      id: movie.imdbID,
      title: movie.Title,
      year: movie.Year,
      img: movie.Poster
    }
  ))
}