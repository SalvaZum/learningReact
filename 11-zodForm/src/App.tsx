import { useFieldArray, useForm, useWatch, type FieldError, type FieldErrors } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import './App.css'
import { useState } from 'react'
import { FieldForm } from './FieldForm'
import { type FormTypes, defaultFormValues, FormSchema } from './formSchemas'

function getFieldError( errors: FieldErrors<FormTypes>, path: string ): FieldError | undefined {
  let current: unknown = errors

  if (!current || typeof current !== 'object') return undefined
  current = (current as Record<string, unknown>)[path]
  return current as FieldError | undefined
}

function App() {
  const [formData, setFormData] = useState<FormTypes | null>(null)

  const { register, handleSubmit, formState: { errors }, control, setValue } = useForm<FormTypes>({ 
    defaultValues: defaultFormValues,
    resolver: zodResolver(FormSchema) 
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'languages' })
  
  const education = useWatch({control, name: 'education'})
  const hasWorkExperience = useWatch({control, name: 'hasWorkExperience'})
  const knowsOtherLanguages = useWatch({control, name: 'knowsOtherLanguages'})
  
  const selectOption = (value: "noEducation" | "highSchool" | "university") => {
    setValue('education', value, { shouldValidate: true, shouldDirty: true })
  }

  const companyError = getFieldError(errors, 'companyName')
  const schoolError = getFieldError(errors, 'schoolName')
  const universityError = getFieldError(errors, 'universityName')
  const languagesError = getFieldError(errors, 'languages')

  const onSubmit = (data: FormTypes) => {
    setFormData(data)
  }

  return (
    <>
      <main>
        <section className="flex justify-evenly mt-10">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center justify-center gap-2">
            
            <FieldForm type="text" input="fullName" label="Nombre completo" register={register} />
            {errors?.fullName?.message && <span className="text-red-500 text-sm">{errors.fullName.message}</span>}

            <FieldForm type="email" input="email" label="Correo electrónico" register={register} />
            {errors?.email?.message && <span className="text-red-500 text-sm">{errors.email.message}</span>}

            <FieldForm type="password" input="password" label="Contraseña" register={register} />
            {errors?.password?.message && <span className="text-red-500 text-sm">{errors.password.message}</span>}

            <FieldForm type="password" input="confirmPassword" label='Confirmar contraseña' register={register} />
            {errors?.confirmPassword?.message && <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>}

            <FieldForm type="checkbox" input="hasWorkExperience" label='Experiencia laboral' register={register} />
            {errors?.hasWorkExperience?.message && <span className="text-red-500 text-sm">{errors.hasWorkExperience.message}</span>}

            {hasWorkExperience && (
              <>
                <FieldForm type="text" input="companyName" label='Nombre de la empresa' register={register} />
                {companyError?.message && <span className="text-red-500 text-sm">{companyError.message}</span>}
              </>
            )}
            
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-slate-800">Nivel educativo</legend>

              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={education === 'noEducation'}
                  onChange={(e) => e.target.checked && selectOption('noEducation')}
                />
                <span>Sin estudios formales</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={education === 'highSchool'}
                  onChange={(e) => e.target.checked && selectOption('highSchool')}
                />
                <span>Secundario</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={education === 'university'}
                  onChange={(e) => e.target.checked && selectOption('university')}
                />
                <span>Universitario</span>
              </label>

              {education === 'highSchool' && (
                <>
                  <FieldForm type="text" input="schoolName" label='Nombre del colegio' register={register} />
                  {schoolError?.message && <span className="text-red-500 text-sm">{schoolError.message}</span>}
                </>
              )}

              {education === 'university' && (
                <>
                  <FieldForm type="text" input="universityName" label='Nombre de la universidad' register={register} />
                  {universityError?.message && <span className="text-red-500 text-sm">{universityError.message}</span>}
                </>
              )}

              {errors.education && (
                <p className="text-xs text-red-600">{errors.education.message}</p>
              )}
            </fieldset>

            <FieldForm type="checkbox" input="knowsOtherLanguages" label='Idiomas' register={register} />
            {errors?.knowsOtherLanguages?.message && <span className="text-red-500 text-sm">{errors.knowsOtherLanguages .message}</span>}

            {knowsOtherLanguages && (
              <>
               {fields.map((field, index)=>(
                <div>
                  <label htmlFor={`language.${index}`}>Nombre del idioma:</label>
                  <input {...register(`languages.${index}.name`)} type="text" id={`language.${index}`} />
                  {languagesError?.message && <span className="text-red-500 text-sm">{languagesError.message}</span>}

                  <button disabled={fields.length === 1} type="button" onClick={()=>remove(index)}>Delete</button>
                </div>
               ))}
               <button type="button" onClick={()=>append({ name:'' })} >Agregar idioma</button>
              </>
            )}

            <FieldForm type="checkbox" input="terms" label="Terminos y condiciones" register={register} />
            {errors?.terms?.message && <span className="text-red-500 text-sm">{errors.terms.message}</span>}

            <button type="submit">Enviar</button>
          </form>

          <pre>
            {formData ? `Datos enviados: ${JSON.stringify(formData, null, 2)}` : '{}'}
          </pre>
        </section>
      </main>
    </>
  )
}

export default App
