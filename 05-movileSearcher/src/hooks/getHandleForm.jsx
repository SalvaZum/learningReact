import debounce from "just-debounce-it"

export function useHandleForm ({ handleNewSearch }){
 const debouncedMovies = debounce(({ newSearch })=>(
    handleNewSearch(newSearch)
  ), 500)
  // datos del input
  const handleInput = (event)=>{
    const newSearch = event.target.value
    debouncedMovies({ newSearch })
  }
  // datos del submit
  const handleSubmit = (event)=>{
    event.preventDefault();
    
    const form = new FormData(event.currentTarget)
    const newSearch = form.get('inputSearch')
    handleNewSearch(newSearch)
  }
  return { handleInput, handleSubmit }
}