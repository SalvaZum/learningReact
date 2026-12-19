import { ListOfUsers } from './components/ListOfUsers.tsx'
import { FormButtons } from './components/FormButtons.tsx'
import { useFilters } from './hooks/useFilters.tsx'
import { useGetUsers } from './hooks/useGetUsers.tsx'
import './App.css'

function App() {
  const { users, setUsers, backUpUsers } = useGetUsers()
  const { 
    toggleColors, 
    toggleSortByCountry, 
    restoreUsers, 
    deleteUser, 
    changeUsers, 
    input,
    showColor,
    sortByField,
    sortUsers
  } = useFilters({ users, setUsers, backUpUsers })

  return (
    <>
      <main>
        <h1>Fetch Users</h1>
        <FormButtons
          toggleColors={toggleColors}
          sortByField={sortByField}
          toggleSortByCountry={toggleSortByCountry}
          restoreUsers={restoreUsers}
          input={input}          
          changeUsers={changeUsers}
        />
        
        <section>
          <table style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Foto</th>
                <th onClick={()=>toggleSortByCountry({ field: 'FIRSTNAME' })}>Nombre</th>
                <th onClick={()=>toggleSortByCountry({ field: 'LASTNAME' })}>Apellido</th>
                <th onClick={()=>toggleSortByCountry({ field: 'COUNTRY' })}>País</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <ListOfUsers 
                users={sortUsers}
                showColor={showColor}
                deleteUser={deleteUser}
              />
            </tbody>
          </table>
          
        </section>
      </main>
    </>
  )
}

export default App
