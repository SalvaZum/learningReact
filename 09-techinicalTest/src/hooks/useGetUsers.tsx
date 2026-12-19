import { useState, useRef, useEffect } from "react"
import type { Users } from "../types"

const API = 'https://randomuser.me/api/?results=100'

export function useGetUsers(){
  const [users, setUsers] = useState<Users[]>([])
  const backUpUsers = useRef<Users[]>([])

  useEffect(()=>{
    fetch(API)
      .then(res => {
        if (!res.ok) throw new Error('Error en la respuesta')
        return res.json()
      })
      .then(data =>{ 
        const newUsers = data.results
        backUpUsers.current = newUsers

        return setUsers(newUsers)
      })
      .catch(err => console.error(err) )

  }, [])

  return { users, setUsers, backUpUsers }
}
