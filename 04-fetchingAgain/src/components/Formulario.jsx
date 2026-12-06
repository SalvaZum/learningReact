import { handleUrlRandom } from "../logic/generateRandom.js"

export const Form = ({ handleSetUrl, handleSubmit, handleInputName })=>{
    return(
        <div>
          <button onClick={()=>{handleUrlRandom({ handleSetUrl })}}>Pokemon Aleatorio</button>
          <form onSubmit={handleSubmit}>
            <label htmlFor="inputName">Busca segun nombre del pokemon: </label>
            <input onChange={handleInputName} type="text" id="inputName" name='inputName' placeholder='ej: eevee' />

            <input type="submit" value="Buscar" />
          </form>
        </div>
    )
}