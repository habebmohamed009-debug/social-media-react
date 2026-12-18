import { useEffect, useRef, useState } from "react"
import { isAxiosError } from "axios"
import { CircleX, Edit, X } from "lucide-react"
import { updatePost } from "../services/posts.services"
import type { IPostCard } from "../types/postCard"

export default function EditPost({post,setShowEditPost,refetchPosts}:{post:IPostCard,setShowEditPost:(value:boolean)=>void,refetchPosts:()=>void}) {
    const [editPostTextInput,setEditPostTextInput]=useState<string>()
    const [userImgInput,setUserImgInput]=useState<File|string>()
    const imgInput=useRef<HTMLInputElement>(null)
    const [isLoading,setIsLoading]=useState<boolean>(false)
    function getImgUrl(){
        const imgFile=imgInput.current?.files![0]
        setUserImgInput(imgFile)
    }
    async function editPost(postId:string) {
        const formData=new FormData
        if(editPostTextInput){
            formData.append("body",editPostTextInput)
        }
        if(userImgInput){
            formData.append("image",userImgInput)
        }
        try {
            const {data}=await updatePost(postId,formData)
            if(data.success){
                setEditPostTextInput("")
                refetchPosts()
                setShowEditPost(false)
                setIsLoading(false)
            }
        } catch (error) {
            if(isAxiosError(error)){
                console.log(error.response);
                
            }
        }finally{
            setIsLoading(true)
        }
    }
    useEffect(()=>{
        if(post.body){
            setEditPostTextInput(post.body)
        }
        if(post.image){
            setUserImgInput(post.image)
        }
    },[])
    return (
        <>
        
            <div className="mt-3 px-4">
                    <textarea 
                    value={editPostTextInput} onChange={(e)=>{setEditPostTextInput(e.target.value)}}
                    rows={4}
                    
                    className="resize-none w-full rounded-xl border border-slate-200/90 bg-slate-50/40 px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-400 focus:bg-white focus:outline-none"
                    />
                </div>

                {/* Divider */}
                <hr className="my-3 border-slate-200" />

                {/* Bottom Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4">
                    <div className="flex items-center gap-1 sm:gap-2">
                    {/* Photo/video Button */}
                    <button
                        onClick={()=>{imgInput.current?.click()}}
                        type="button"
                        className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
                    >
                        <input type="file" hidden ref={imgInput} onChange={getImgUrl}/>
                        
                        <svg
                        className="h-5 w-5 text-emerald-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                        </svg>
                        <span>Photo/video</span>
                    </button>

                    {/* Feeling/activity Button */}
                    <button
                        type="button"
                        className=" flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
                    >
                        <svg
                        className="h-5 w-5 text-amber-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                        <line x1="9" y1="9" x2="9.01" y2="9" />
                        <line x1="15" y1="9" x2="15.01" y2="9" />
                        </svg>
                        <span>Feeling/activity</span>
                    </button>
                    </div>

                    {/* Post Button */}
                    <div className="space-x-3">
                        <button
                            onClick={()=>{
                                setShowEditPost(false)
                            }}
                            type="button"
                            className=" cursor-pointer inline-flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
                            >
                                
                                <span>Cancel</span>
                                <X size={16}/>  
                            
                        </button>
                        <button
                            onClick={()=>{
                                editPost(post._id)
                            }}
                            type="button"
                            className=" cursor-pointer inline-flex items-center gap-2 rounded-lg bg-blue-400 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                            >
                            
                                <span>Edit Post</span>
                                <Edit size={16}/>  
                            
                        </button>
                    </div>
                </div>
                {userImgInput && (
                        <div className="bg-gray-300 p-3 mt-3 relative rounded-xl">
                            <img
                                src={typeof userImgInput=="string"?userImgInput:URL.createObjectURL(userImgInput)}
                                alt="Comment attachment preview"
                                className="w-full  rounded-lg object-contain"
                            />
                            <CircleX
                                onClick={()=>{
                                    setUserImgInput(undefined)
                                }}
                                className="cursor-pointer absolute top-5 right-5 text-slate-700 hover:text-red-600"
                            />
                        </div>
                        )}
        </>
    )
}
