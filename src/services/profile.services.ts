import axios from "axios";

const BASE_URL=import.meta.env.VITE_API_URL

export async function getMyprofile() {
    const data=await axios.get(`${BASE_URL}/users/profile-data`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
}
export async function getUserPosts(userId:string) {
    const data=await axios.get(`${BASE_URL}/users/${userId}/posts`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
}