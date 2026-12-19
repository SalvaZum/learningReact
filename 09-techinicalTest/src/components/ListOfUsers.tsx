import type { Users } from "../types.d.ts"

interface Props{
    users: Users[],
    showColor: boolean,
    deleteUser: (id:string)=>void
}

export function ListOfUsers({ users, showColor, deleteUser } : Props){
    return (
        <>
        { 
            users.map((user) => {
                const classes = showColor ? 'zebra' : ''
                return(
                  <tr key={user.login.uuid} className={classes}>
                    <td>
                      <img src={user.picture.thumbnail} alt={`picture of ${user.name.first}`} />
                    </td>
                    <td>{user.name.first}</td>
                    <td>{user.name.last}</td>
                    <td>{user.location.country}</td>
                    <td>
                      <button type="button" onClick={()=>deleteUser(user.login.uuid)}>
                        Delete
                      </button>
                    </td>
                  </tr>
              )}
        )}
        </>
    )
}
