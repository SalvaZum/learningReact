import { SUPPORTED_LANGUAGES } from "../constants.tsx"
import type { PropsSelector, Languages } from "../type.d.tsx"

export function SelectorLanguage({ type, action, value } : PropsSelector){
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>)=>{
    action(e.target.value as Languages)
  }

  return (
      <select 
        className='p-2' 
        onChange={handleChange}
        value={value}
      >
        {type === 'to' ? '' : <option key='auto' value='auto'>Detectar idioma</option> }

        {Object.entries(SUPPORTED_LANGUAGES).map(([clave, valor])=>(
          <option key={clave} value={clave}>{valor}</option>
        ))}
      </select>
  )
}