import { useState, useEffect } from "react"

export function useChangePath(){
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(()=>{
    const onLocation = ()=>{
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('pushstate', onLocation)
    window.addEventListener('popstate', onLocation)

    return()=>{
      window.removeEventListener('pushstate', onLocation)
      window.removeEventListener('popstate', onLocation)
    }
  }, [])

  return { currentPath }
}