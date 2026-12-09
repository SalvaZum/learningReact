import { useFetchProduct } from "./getProducts.js"
import { FilterContext } from "../context/FiltersContext.jsx"
import { useContext } from "react"

export function useFilterProducts(){
  const { products, setProducts } = useFetchProduct()
  const { filters } = useContext(FilterContext)

  // filtrar productos
  const filterProducts = ({ products }) =>{
    if (!products) return

    const newProducts = products.filter(item=>
      item.price >= filters.minPrice &&
      ( filters.category === 'all' || filters.category === item.category )
    )
    return newProducts
  }
  const filteredProducts = filterProducts({ products: products })

  return { products: filteredProducts  }
}