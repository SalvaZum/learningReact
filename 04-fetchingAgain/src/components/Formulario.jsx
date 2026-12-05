export const Form = ({handleUrlRandom, handleSubmit, setInputName})=>{
    return(
        <div>
          <button onClick={handleUrlRandom}>Pokemon Aleatorio</button>
          <form onSubmit={handleSubmit}>
            <label htmlFor="inputName">Busca segun nombre del pokemon: </label>
            <input onChange={(e)=>{setInputName(e.target.value)}} type="text" id="inputName" name='inputName' placeholder='ej: eevee' />

            <input type="submit" value="Buscar" />
          </form>
        </div>
    )
}