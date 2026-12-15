import type { PropTextarea } from "../type.d.tsx"

export function Textarea({ type, value, action, placeholder, loading } : PropTextarea){
    const styles = type === 'to' ? 'bg-slate-800/50' : ''

    return(
        <textarea 
          onChange={action}
          placeholder={loading ? 'Traduciendo' : placeholder}
          value={value}
          className={`p-3 h-100 ${styles}`} 
        />
    )
}