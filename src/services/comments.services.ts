import axios from "axios";

const BASE_URL=import.meta.env.VITE_API_URL

export async function getPostComments(postId:string) {
    const data=await axios.get(`${BASE_URL}/posts/${postId}/comments?`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
} 
export async function createComment(postId:string,formData:FormData) {
    const data=await axios.post(`${BASE_URL}/posts/${postId}/comments?`,formData,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
} 
export async function updateComment(postId:string,commentId:string,formData:FormData) {
    const data=await axios.put(`${BASE_URL}/posts/${postId}/comments/${commentId}`,formData,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
} 
export async function deleteComment(postId:string,commentId:string) {
    const data=await axios.delete(`${BASE_URL}/posts/${postId}/comments/${commentId}`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return data
} 