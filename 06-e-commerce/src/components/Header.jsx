import { useId, useContext } from "react"
import { FilterContext } from "../context/FiltersContext.jsx"
import { useHandleChangeFilters } from '../hooks/getHandleChangeFilters.jsx'

export function Header(){
    const { filters } = useContext(FilterContext) // obtenemos las value del contexto
    const { changeMinPrice, changeCategory } = useHandleChangeFilters()
    // generar id's
    const firstInput = useId()
    const secondInput = useId()

    return(
        <section className='w-full text-center mb-10 p-5'>
          <h1 className='text-3xl font-bold'>Shopping</h1>

          <div className='flex justify-evenly my-5'>
            <div className='flex gap-4'>
              <label htmlFor={firstInput}>Minimo precio</label>
              <input  
                type="range" 
                id={firstInput} 
                onChange={changeMinPrice}
                value={filters.minPrice} 
                min={0}
                max={1000}
              />
              <p>{filters.minPrice}</p>
            </div>

            <div className='flex gap-4'>
              <label htmlFor={secondInput}>Categoria</label>
              <select onClick={changeCategory} id={secondInput}>
                <option value="all">Todas</option>
                <option value="men's clothing">Ropa de hombre</option>
                <option value="jewelery">Joyería</option>
              </select>
            </div>
          </div>
        </section>
    )
}