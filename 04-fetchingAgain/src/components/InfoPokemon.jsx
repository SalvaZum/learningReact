export const InfoPokemon = ({pokemonName, pokemonImg, habitat})=>{
    return(
        <>
            {pokemonName && <h1>Nombre del pokemon: {pokemonName}</h1>}

            <div style={{ display: 'flex' }}>
            {pokemonImg && 
                <img 
                style={{ width: '200px' }}
                src={pokemonImg} 
                alt='Imagen de un pokemon extraida desde una API' 
            />}
            {habitat && <p>Habitat: {habitat}</p>}
            </div>
        </>
    )
} 