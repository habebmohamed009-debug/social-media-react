import { Spinner } from "@heroui/react"
import { isAxiosError } from "axios"
import { CircleX} from "lucide-react"
import {  useEffect, useRef, useState } from "react"

import { updateComment } from "../services/comments.services"
import type { IPostCard } from "../types/postCard"


export default function EditComment({post,refetchPosts,setShowEditComment}:{post:IPostCard,refetchPosts:()=>{},setShowEditComment:(value:boolean)=>void}) {
    const [userTextInput,setUserTextInput]=useState<string>()
    const [userImgInput,setUserImgInput]=useState<File|string>()
    const [loading, setLoading] = useState<boolean>(false)

    const imgInput=useRef<HTMLInputElement>(null)
    function getImgUrl(){
        const imgFile=imgInput.current?.files![0]
        setUserImgInput(imgFile)
    }
    async function adjustComment(postId:string) {
        console.log("hi");
        
        const formData=new FormData
        if(userTextInput){
            formData.append("content",userTextInput)
        }
        if(userImgInput){
            formData.append("image",userImgInput)
        }
        setLoading(true)
        try {
            const commentId=post.topComment._id
            const {data}=await updateComment(postId,commentId,formData)
            console.log(data);
            
            if(data.success){
                setUserTextInput("")
                refetchPosts()
                setShowEditComment(false)
            }
        } catch (error) {
            if(isAxiosError(error)){
                console.log(error.response);
                
            }
        }finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        if(post.topComment?.content){
            setUserTextInput(post.topComment.content)
        }
        if(post.topComment?.image){
            setUserImgInput(post.topComment.image)
        }
        
        
    },[])
    return (
        <>
            <div className="flex-1 rounded-2xl bg-slate-100/80 px-3.5 py-2.5 transition-colors focus-within:bg-slate-100">
                    <textarea
                    value={userTextInput} onChange={(e)=>{setUserTextInput(e.target.value)}}
                    rows={2}
                    
                    className="w-full resize-none bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                    />

                    {/* Bottom Actions Toolbar */}
                    <div className="mt-1 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            {/* Add Image Button */}
                            <button
                            onClick={()=>{imgInput.current?.click()}}
                            type="button"
                            aria-label="Attach image"
                            className="cursor-pointer rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
                            >
                            <input type="file" hidden ref={imgInput} onChange={getImgUrl}/>
                            <svg
                                className="h-4.5 w-4.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <polyline points="21 15 16 10 5 21" />
                            </svg>
                            </button>

                            {/* Add Emoji Button */}
                            <button
                            type="button"
                            aria-label="Add emoji"
                            className="rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
                            >
                            <svg
                                className="h-4.5 w-4.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                                <line x1="9" y1="9" x2="9.01" y2="9" />
                                <line x1="15" y1="9" x2="15.01" y2="9" />
                            </svg>
                            </button>
                        </div>
                        <div className="flex items-center">
                            <button
                            type="button"
                            disabled={loading}
                            onClick={()=>{
                                setShowEditComment(false)
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors  hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                            <CircleX size={40} className="text-danger"/>
                            
                        </button>
                        {/* Submit Comment Button */}
                        <button
                            disabled={loading ||!userTextInput?.trim() && !userImgInput}
                            onClick={()=>{
                                adjustComment(post._id)
                            }}
                            type="button"
                            aria-label="Send comment"
                            className={` flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm transition-colors ${loading ||(!userTextInput?.trim() && !userImgInput)?"":"cursor-pointer hover:bg-blue-700"} `}
                        >
                            {loading?<Spinner/>:<svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            >
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                            </svg>}
                        </button>
                        </div>
                    </div>
                    {userImgInput && (
                        <div className="bg-gray-300 p-3 mt-3 relative rounded-xl">
                            <img
                                src={typeof userImgInput=="string" ?userImgInput:URL.createObjectURL(userImgInput)}
                                alt="Comment attachment preview"
                                className="max-h-60 rounded-lg object-cover"
                            />
                            <CircleX
                                onClick={()=>{
                                    setUserImgInput(undefined)
                                }}
                                className="cursor-pointer absolute top-5 right-5 text-slate-700 hover:text-red-600"
                            />
                        </div>
                        )}
                </div>
        </>
    )
}
