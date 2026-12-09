import { useFilterProducts } from '../hooks/getFilteredProducts.jsx'
import { Product } from './Product.jsx'

export function ProductsContainer(){
    const { products } = useFilterProducts()

    return(
        <section className='responsive-grid gap-10 p-5'>
          {products ? (
            <>
              { products.map(item=>( <Product key={item.id} prod={item}></Product> ))}
            </>
          ) : 'No hay productos'}
        </section>
    )
} 
