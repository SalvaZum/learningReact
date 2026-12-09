import { createContext } from "react";
import { useReducer } from "react";
import { cartReducer } from "../reducer/cartReducer.jsx";

export const initialState = JSON.parse(window.localStorage.getItem('cart')) || []

// 1. crear contexto | es que consumimos en la app
export const CartContext = createContext();

// 2. crear provider | el que crea el ambiente
export function CartProvider({ children }){
    // const [estado, function para hacer el reducer] = useReducer(function, estado inicial)
    const [state, dispatch] = useReducer(cartReducer, initialState) 

    const addToCart = ({ newProduct })=>{
        dispatch({ type: 'ADD_TO_CART', newProduct })
    }
    const deleteCart = ({ newProduct })=>{
        dispatch({ type: 'DELETE_CART', newProduct })
    }
    const deleteItem = ({ newProduct })=>{
        dispatch({ type: 'DELETE_ITEM', newProduct })
    }
   
    return(
        <CartContext.Provider value={{ cart: state, addToCart, deleteCart, deleteItem }}>
            {children}
        </CartContext.Provider>
    )
}