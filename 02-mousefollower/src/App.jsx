  import { useState, useEffect, useRef } from 'react'
  import { MouseFollower } from './components/MouseFollower.jsx'
  import { speeds, initialPositions } from './constants.js'
  import './App.css'
  
  const calculateTrail = (current, target)=>{
    let leader = target

    return current.map((item, index)=>{
      const speed = speeds[index]
      const nextPoint = {
        x: item.x + (leader.x - item.x) * speed,
        y: item.y + (leader.y - item.y) * speed
      }
      leader = nextPoint
      return nextPoint
    })
  }
  
  function App() {
    const posRef = useRef({ x: 0, y:0 }) // Al actualizar el valor, no re-rendiriza el componente
    const [position, setPosition] = useState(initialPositions)

    useEffect(()=>{
      const handleMove = (e)=>{
        const { clientX, clientY } = e
        posRef.current = ({ x: clientX, y: clientY}) // Accede al valor, y modifica con los nuevos datos
      }

      window.addEventListener('pointermove', handleMove)

      let frameId

      const animate = ()=>{
        setPosition( prev => calculateTrail(prev, posRef.current) ) // postRef.current, accede al valor del useRef
        frameId = requestAnimationFrame(animate)
      }
      frameId = requestAnimationFrame(animate)

      return ()=>{ // clean up de las suscripciones
        window.removeEventListener('pointermove', handleMove)
        cancelAnimationFrame(frameId) // Cancela animacion
      }
    }, [posRef])

    return (
      <main className='relative h-screen overflow-hidden'>
        <MouseFollower position={position} />
      </main>
    )
  }

  export default App
