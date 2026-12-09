import { initialState } from "../context/CartContext.jsx"

export const updateLocalStorage = (state)=>{
    window.localStorage.setItem('cart', JSON.stringify(state))
}

// recibe: (estado, recibe parametros del reducer)
export function cartReducer(state, action){
    const { type: actionType, newProduct } = action

    switch(actionType){
        case 'ADD_TO_CART': {
            const { id } = newProduct
            const indexFound = state.findIndex(item => item.product.id === id)
            
            if (indexFound >= 0){
                const newCart = structuredClone(state)
                newCart[indexFound].quantity += 1
                updateLocalStorage(newCart)
                return newCart
            }

            const newCart = [
                ...state,
                { product: newProduct, quantity: 1 }
            ]
            updateLocalStorage(newCart)
            return newCart
        }
        case 'DELETE_CART': {
            updateLocalStorage(initialState)
            return initialState
        }
        case 'DELETE_ITEM': {
            const filteredCart = state.filter(item => item.product.id !== newProduct.id)
            updateLocalStorage(filteredCart)
            return filteredCart
        }
    }
    return state
}