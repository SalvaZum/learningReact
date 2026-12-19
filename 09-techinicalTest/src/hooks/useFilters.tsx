import { useMemo, useState, type RefObject } from "react";
import type { Users } from "../types";

interface Props{
  users: Users[];
  setUsers: (users: Users[])=>void
  backUpUsers: RefObject<Users[]>
}

export function useFilters({ users, setUsers, backUpUsers } : Props){
  const [showColor, setShowColor] = useState(true)
  const [sortByField, setSortByField] = useState('')
  const [input, setInput] = useState('')

  const toggleColors = ()=>{
    setShowColor(!showColor)
  } 
  
  const toggleSortByCountry = ({ field } : { field: string })=>{
    setSortByField(field)
  }

  const restoreUsers = ()=>{
    const backUp = backUpUsers.current
    setUsers(backUp)
    setSortByField('')
    setInput('')
  }

  const deleteUser = (id: string)=>{
    const newUsers = users.filter( user => user.login.uuid !== id )
    setUsers(newUsers)
  }

  const changeUsers = (event: React.ChangeEvent<HTMLInputElement>)=>{
    setInput(event.target.value)
  }

  const filteredUsers = useMemo(()=>{
    return users.filter(user => user.location.country.toLocaleLowerCase().includes(input.toLocaleLowerCase()))
  }, [users, input])

  const sortUsers = useMemo(()=>{
    switch (sortByField) {
      case 'COUNTRY':
        return filteredUsers.toSorted((a, b)=>{
            return a.location.country.localeCompare(b.location.country)
          })
        break;
      case 'FIRSTNAME':
        return filteredUsers.toSorted((a, b)=>{
            return a.name.first.localeCompare(b.name.first)
          })
        break;
      case 'LASTNAME':
        return filteredUsers.toSorted((a, b)=>{
            return a.name.last.localeCompare(b.name.last)
          })
        break;
    
      default:
        return filteredUsers
        break;
    }
  }, [filteredUsers, sortByField])

  return {
    toggleColors, 
    toggleSortByCountry, 
    restoreUsers, 
    deleteUser, 
    changeUsers, 
    input,
    showColor,
    sortByField,
    sortUsers
  }
}