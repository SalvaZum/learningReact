export function ListOfMovies({ movies }){
  return(
    <>
    { movies.map((movie)=>(
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <p>{movie.year}</p>
          <img src={movie.img} alt="" />
        </div>
      )) }
    </>
  )
}