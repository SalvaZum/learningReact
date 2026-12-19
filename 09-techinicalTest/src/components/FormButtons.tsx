
interface Props{
    toggleColors: ()=>void;
    sortByField: string;
    toggleSortByCountry: ({ field }: {field: string})=>void;
    restoreUsers: ()=>void;
    input: string;
    changeUsers: (e:React.ChangeEvent<HTMLInputElement>) => void;
}

export function FormButtons({ toggleColors, sortByField, toggleSortByCountry, restoreUsers, input, changeUsers } : Props){
    return(
        <header>
          <button type="button" onClick={toggleColors}>
            Colorear
          </button>
          <button type="button" onClick={()=>toggleSortByCountry({ field: sortByField === 'COUNTRY' ? '' : 'COUNTRY' })}>
            {sortByField === 'COUNTRY' ? 'No ordenar por país' : 'Ordenar por país'}
          </button>
          <button type="button" onClick={restoreUsers}>
            Restore InitialState
          </button>
          <input type="text" name="inputCountry" id="inputCountry" placeholder='Filtra por país...' value={input} onChange={(e)=>changeUsers(e)} />
        </header>
    )
}
