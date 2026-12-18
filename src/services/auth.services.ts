import axios from "axios";
import type { changePasswordSchemaType, loginSchemaType, registerSchemaType } from "../schemas/auth.schema";
const BASE_URL=import.meta.env.VITE_API_URL

export async function registerUser(formData:registerSchemaType) {
    const data=await axios.post(`${BASE_URL}/users/signup`,formData)
    return data
}   
export async function loginUser(formData:loginSchemaType) {
    const data=await axios.post(`${BASE_URL}/users/signin`,formData)
    return data
}   
export async function changePassword(formData:changePasswordSchemaType) {
    const data=await axios.patch(`${BASE_URL}/users/change-password`,formData,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
}   