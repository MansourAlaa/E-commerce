import * as z from 'zod'

export const registerSchema = z.object({
    name : z.string().nonempty("This field can’t be empty").min(2).max(15),
    email : z.email().nonempty("This field can’t be empty"),
    password : z.string().nonempty("This field can’t be empty").min(6),
    rePassword : z.string().nonempty("This field can’t be empty").min(6),
    phone : z.string().regex(/^01[0251][0-9]{8}$/)
}).refine((object)=>object.password === object.rePassword , {
    path : ['rePassword'],
    error : "Password and rePassword not match"
});

export type registerSchemaType = z.infer<typeof registerSchema>