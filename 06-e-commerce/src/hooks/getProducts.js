import { useEffect, useState } from "react"
import { API_PRODUCTS } from "../App.jsx"

export function useFetchProduct(){
  const [products, setProducts] = useState()

  useEffect(()=>{
    fetch(API_PRODUCTS)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar los productos')
        return res.json()
      })
      .then(data => {
        const newProducts = data
        setProducts(newProducts)
      })

  }, [])

  return { products, setProducts }
}