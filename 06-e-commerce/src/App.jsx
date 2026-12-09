import { Header } from './components/Header.jsx'
import { ProductsContainer } from './components/ProductsContainer.jsx'
import { Carrito } from './components/Carrito.jsx' 
import { CartProvider } from './context/CartContext.jsx'
import './App.css'

export const API_PRODUCTS = 'https://fakestoreapi.com/products'

function App() {

  return (
    <>
      <main>
        <CartProvider>
          <Carrito />
          <Header />
          <ProductsContainer />
        </CartProvider>
      </main>
    </>
  )
}

export default App
 