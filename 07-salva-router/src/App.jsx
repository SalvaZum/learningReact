import { lazy, Suspense } from 'react'
import { Route } from './salva-router/Route.jsx'
import { Router } from './salva-router/Router.jsx'
import './App.css'

const LazyAboutPage = lazy(()=> import('./components/About.jsx') )
const LazyHomePage = lazy(()=> import('./components/Home.jsx') ) 

function App() {
  return (
    <>
      <main>
        <Suspense fallback={<h1>Loading...</h1>}>
          <Router>
            <Route path='/' element={<LazyHomePage />} />
            <Route path='/about' element={<LazyAboutPage />} />
          </Router>
        </Suspense>
      </main>
    </>
  )
}

export default App
