import { useContext } from "react"
import { FilterContext } from "../context/FiltersContext.jsx"

export function useHandleChangeFilters(){
    const { setFilters } = useContext(FilterContext) // obtenemos las values del contexto

    const changeMinPrice = (event)=>{
        const newPrice = event.target.value
        setFilters(prev=>{
            return {...prev, minPrice: newPrice}
        })
    }

    const changeCategory = (event)=>{
        const newCategory = event.target.value
        setFilters(prev=>{
            return {...prev, category: newCategory}
        })
    }

    return { changeMinPrice, changeCategory }
}