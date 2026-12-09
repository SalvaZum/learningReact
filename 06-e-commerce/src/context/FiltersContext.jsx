import { createContext, useState } from "react";

// 1. crear el contexto || esta es la que se usa en el resto de la App
export const FilterContext = createContext();

// 2. crear el provider || esta se usa en el punto de entrada de la App
export function FilterProvider({ children }){
    const [filters, setFilters] = useState({category: 'all', minPrice: '0'})

    return(
        <FilterContext.Provider value={{ filters, setFilters}}>
            {children}
        </FilterContext.Provider>
    )
}