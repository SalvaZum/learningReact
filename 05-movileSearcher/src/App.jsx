import './App.css'
import { useState } from 'react'
import { ListOfMovies } from './components/ListOfMovies.jsx';
import { useHandleMoviesApi } from './hooks/getHandleMoviesApi.jsx'
import { useHandleForm } from './hooks/getHandleForm.jsx';

export const MOVIES_API = `http://omdbapi.com/?apikey=9275aa80&s=`

function App() {
  const [search, setSearch] = useState('')
  const handleNewSearch = (newSearch)=>{ setSearch(newSearch) }
  // custom hooks
  const { movies } = useHandleMoviesApi({ search })
  const { handleInput, handleSubmit } = useHandleForm({ handleNewSearch })
  
  return (
    <main>
      <section className='formulario'>
        <form onSubmit={handleSubmit} >
          <label htmlFor="inputSearch">Nombre de la pelicula: </label>
          <input onChange={handleInput} type="text" id="inputSearch" name="inputSearch" placeholder="ex: Avengers, Matrix, Spiderman, etc." />

          <button type="submit">Buscar</button>
        </form>
      </section>

      <section id='moviesSearched' className='grid-responsive'>
        {movies ? <ListOfMovies movies={movies} /> : <p>No se encontraron peliculas</p>}
      </section>
    </main>
  )
}

export default App
