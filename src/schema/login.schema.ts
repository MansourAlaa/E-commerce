import * as z from 'zod'

export const loginSchema = z.object({
    email : z.email().nonempty("This field can’t be empty"),
    password : z.string().nonempty("This field can’t be empty").min(6)
})

export type loginSchemaType = z.infer<typeof loginSchema>