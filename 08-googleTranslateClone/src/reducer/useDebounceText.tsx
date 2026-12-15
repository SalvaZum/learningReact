import { useEffect, useState } from "react"

export function useDebounce<T>(value: T, delay = 800){
  const [debounce, setDebounce] = useState<T>(value)

  useEffect(()=>{
    const timer = setTimeout(()=>{
      return setDebounce(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])
  
  return debounce
}