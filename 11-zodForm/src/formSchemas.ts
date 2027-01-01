import z from "zod"

export const hasWorkExperienceSchema = z.discriminatedUnion('hasWorkExperience', [
  z.object({
    hasWorkExperience: z.literal(true),
    companyName: z.string().trim().min(2, { message: 'Minimo 2 caracteres' })
  }),
  z.object({
    hasWorkExperience: z.literal(false)
  })
])

export const educationSchema = z.discriminatedUnion('education', [
  z.object({
    education: z.literal('noEducation')
  }),
  z.object({
    education: z.literal('highSchool'),
    schoolName: z.string().min(3, { message: 'Minimo 3 caracteres' })
  }), 
  z.object({
    education: z.literal('university'),
    universityName: z.string().min(3, { message: 'Minimo 3 caracteres' })
  }),
])

export const languagesSchema = z.discriminatedUnion('knowsOtherLanguages', [
  z.object({
    knowsOtherLanguages: z.literal(true),
    languages: z.array(
      z.object({
        name: z.string().min(3, { message: 'Mini 3 caracteres' })
      })
    )
  }),
  z.object({
    knowsOtherLanguages: z.literal(false)
  })
])

export const FormSchema = z.object({
  fullName: z.string().trim().min(5, { message: 'El nombre completo debe tener al menos 5 caracteres' }),
  email: z.email(),
  password: z.string().trim().min(8, { message: 'La contraseña debe tener al menos 8 caracteres' }).regex(/[A-Z]/, 'Debe incluir al menos una letra mayúscula'),
  confirmPassword: z.string().trim(),
  terms: z.boolean().refine((value) => value === true, { message: 'Debes aceptar los terminos y condiciones'})
})
  .and(hasWorkExperienceSchema)
  .and(educationSchema)
  .and(languagesSchema)
  .refine(data => data.password === data.confirmPassword, { message: 'Las contraseñas no coinciden', path: ['confirmPassword'] })

export type FormTypes = z.infer<typeof FormSchema>

export const defaultFormValues: Partial<FormTypes> = {
  hasWorkExperience: false,
  education: 'noEducation',
  knowsOtherLanguages: false,
  terms: false,
}
