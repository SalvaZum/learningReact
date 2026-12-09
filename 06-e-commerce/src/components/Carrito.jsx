import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext.jsx"

export function Carrito(){
    const [ visibility, setVisibility ] = useState(false)
    const { cart, addToCart, deleteCart, deleteItem } = useContext(CartContext)

    return(
        <>
            <section className="fixed">
                <button 
                    type="button"
                    className="m-5 p-2 text-white font-bold bg-blue-600 rounded-2xl"
                    onClick={()=>{setVisibility(!visibility)}}
                >Carrito</button>
                <div className={`${visibility ? 'block' : 'hidden'} w-fit bg-slate-500/80 flex flex-col gap-3 p-5 w-2/3 h-screen text-white`}>
                    {cart
                        ? cart.map(item =>
                            <div key={item.product.id} className="bg-slate-600 p-2 rounded-2xl">
                                <p>{item.product.title} - 
                                    <span>{item.quantity}</span> 
                                    <button onClick={()=>{addToCart({ newProduct: item.product })}} className="p-1 bg-blue-600 rounded-2xl" type="button">+</button>
                                    <button onClick={()=>{deleteItem({ newProduct: item.product })}} className="p-1 bg-red-600 rounded-2xl" type="button">-</button>
                                </p>
                            </div>
                        ) 
                        : <p>No hay productos en el carrito</p>
                    }
                    <button 
                        type="button"
                        onClick={deleteCart}
                        className='bg-red-600 p-2 rounded-2xl'
                    >
                        Limpiar
                    </button>
                </div>
            </section>
        </>
    )
}
 