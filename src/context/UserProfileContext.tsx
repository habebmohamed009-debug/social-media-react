import { createContext, useContext, useEffect, useState } from "react"
import { getMyprofile, getUserPosts } from "../services/profile.services";
import { isAxiosError } from "axios";
import type { IUserProfile } from "../types/profile";
import { authContext } from "./AuthContext";
import type { IPostCard } from "../types/postCard";

export type userTypeProfile={
    userData:IUserProfile|null
    userPosts:IPostCard[]|null
    getMyPosts:()=>{}

}
export const userContext=createContext<userTypeProfile>({
    userData:null,
    userPosts:[],
    getMyPosts:async ()=> {}

})
export default function UserProfileContextProvider({children}:{children:React.ReactNode}) {
        const{token}=useContext(authContext)
        const [userData, setUserData] = useState<IUserProfile|null>(null)
        const [userPosts, setUserPosts] = useState<IPostCard[]>([])
        const userId:string|undefined=userData?._id
    async function getProfileInfo() {
        try {
        const{data}=await getMyprofile();
        const userProfileData:IUserProfile=data.data.user
        setUserData(userProfileData)
        console.log(data);
        
        } catch (error) {
        (isAxiosError(error) && console.log(error.response))
        }
        
    }
    async function getMyPosts(){
        
        try {
        const {data}=await getUserPosts(userId!)
        const myPosts:IPostCard[]=data.data.posts
        setUserPosts(myPosts)
        console.log(data);
        
        } catch (error) {
        (isAxiosError(error) && console.log(error.response))
        }
    }
    
    useEffect(()=>{
        if(token){
            getProfileInfo() 
        }
    },[token])

    useEffect(() => {
    if (userId) {
        getMyPosts();
    }
    }, [userId]);
    return (
        <>
        <userContext.Provider value={{userData,
        userPosts,
        getMyPosts}}>
            {children}
        </userContext.Provider>
        </>
    )
}
