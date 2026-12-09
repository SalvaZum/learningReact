import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

export function Product({ prod }){
    const { addToCart } = useContext(CartContext)

    const handleClick = ()=>{
        addToCart({ newProduct: prod });
    }
                
    return(
    <div key={prod.id} className='flex flex-col justify-start items-center gap-3'>
      <img src={prod.image} alt={prod.title} className='w-40 h-auto' />
      <p>{prod.title}</p>
      <button 
        className='bg-blue-400 p-2 rounded-2xl mt-auto'
        onClick={handleClick}
      >
        <span>${prod.price} - Comprar</span>
      </button>
    </div>
    )
}