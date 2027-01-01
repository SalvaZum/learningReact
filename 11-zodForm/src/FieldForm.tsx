import type { UseFormRegister } from "react-hook-form"
import type { FormTypes } from "./formSchemas"

interface PropsFieldForm{ 
  type: string,
  input: keyof FormTypes | 'companyName' | 'schoolName' | 'universityName', 
  label: string,
  register: UseFormRegister<FormTypes> 
}

export function FieldForm({ type, input, label, register }:PropsFieldForm) {
  return(
    <div className="flex flex-col gap-2">
      <label 
        htmlFor={input}
        className="text-sm text-gray-700"
      >
        {label}
      </label>
      <input 
        className="border border-gray-300 rounded-md py-1 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        type={type} 
        id={input}
        {...register(input)}
      />
    </div>
  )
}