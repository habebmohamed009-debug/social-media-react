import * as z from "zod"

export const registerSchema=z.object({
    name:z.string().nonempty("name is required").min(3,"name must me more than 3 chars").max(15,"name must be less than 15 chars"),
    username:z.string().nonempty("name is required").min(3,"name must me more than 3 chars").max(15,"name must be less than 15 chars"),
    email:z.email(),
    gender:z.string().nonempty("gender is req"),
    dateOfBirth:z.string().nonempty("BirthDate is req").refine((date)=>{
        const currentYear=new Date().getFullYear();
        const birthYear=new Date(date).getFullYear();
        const age =currentYear-birthYear;
        return age >=18;
    },{error:"age must be at least 18 Years"}),
    password:z.string().nonempty("password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"choose a valid password"),
    rePassword:z.string().nonempty("confirm your password")
}).refine((data)=>{
    return data.password==data.rePassword
},{
    path:["rePassword"],
    error:"password doesn't match"
})

export type registerSchemaType=z.infer<typeof registerSchema>

export const loginSchema=z.object({
    email:z.email(),
    password:z.string().nonempty("password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"choose a valid password"),
})

export type loginSchemaType=z.infer<typeof loginSchema>


export const changePasswordSchema=z.object({
    password:z.string().nonempty("current password is required"),
    newPassword:z.string().nonempty("new password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"choose a valid password")
}).refine((data) => data.newPassword !== data.password, {
    path: ["newPassword"],
    error: "new password must be different from current password",
  });

export type changePasswordSchemaType=z.infer<typeof changePasswordSchema>