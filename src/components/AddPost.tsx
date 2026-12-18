import { useContext, useRef, useState } from "react"
import { createPost } from "../services/posts.services"
import { isAxiosError } from "axios"
import { Spinner } from "@heroui/react"
import { CircleX } from "lucide-react"
import { userContext } from "../context/UserProfileContext"
import EmojiPicker, { type EmojiClickData } from "emoji-picker-react";

export default function AddPost({refetchPosts}:{refetchPosts:()=>{}}) {
    const [userTextInput,setUserTextInput]=useState<string>("")
    const [showEmoji, setShowEmoji] = useState(false);
    const [userImgInput,setUserImgInput]=useState<File|null>()
    const [loading, setLoading] = useState<boolean>(false)
    const imgInput=useRef<HTMLInputElement>(null)
    const{userData}=useContext(userContext)
    function getImgUrl(){
        const imgFile=imgInput.current?.files![0]
        setUserImgInput(imgFile)
    }
    async function addNewPost() {
        const formData=new FormData
        if(userTextInput){
            formData.append("body",userTextInput)
        }
        if(userImgInput){
            formData.append("image",userImgInput)
        }
        setLoading(true)
        try {
            const {data}=await createPost(formData)
            if(data.success){
                setUserTextInput("")
                refetchPosts()
                setUserImgInput(null)
                setShowEmoji(false);
            }
        } catch (error) {
            if(isAxiosError(error)){
                console.log(error.response);
                
            }
        }finally{
            setLoading(false)
        }
    }
    return (
        <>
        
            <div className="w-full  rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                {/* Header: Avatar, Name & Privacy Selector */}
                <div className="flex items-center gap-3">
                    <img
                    src={userData?.photo}
                    alt={userData?.name}
                    className="h-11 w-11 shrink-0 rounded-full border border-slate-200 object-cover"
                    />
                    <div className="min-w-0">
                    <h3 className="truncate text-[15px] font-bold leading-snug text-slate-900">
                        {userData?.name}
                    </h3>

                    <button
                        type="button"
                        className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-200/80"
                    >
                        <svg
                        className="h-3.5 w-3.5 text-slate-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                        </svg>
                        <span>Public</span>
                        <svg
                        className="h-3.5 w-3.5 text-slate-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>
                    </div>
                </div>

                {/* Text Area */}
                <div className="mt-3 px-4 ">
                    <textarea 
                    value={userTextInput} onChange={(e)=>{setUserTextInput(e.target.value)}}
                    rows={4}
                    placeholder={`What's on your mind, ${userData?.name}?`}
                    className="resize-none w-full rounded-xl border border-slate-200/90 bg-slate-50/40 px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-400 focus:bg-white focus:outline-none"
                    />
                </div>

                {/* Divider */}
                <hr className="my-3 border-slate-200" />

                {/* Bottom Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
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
                        onClick={() => setShowEmoji((prev) => !prev)}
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
                    <div className="relative flex flex-wrap items-center justify-between gap-2">
                        <div
                            className={showEmoji ? "absolute top-full left-0 z-50 mt-2" : "hidden"}
                        >
                            <EmojiPicker
                            onEmojiClick={(emojiData: EmojiClickData) => {
                                setUserTextInput((prev?) => prev + emojiData.emoji);
                            }}
                            />
                        </div>
                    </div>
                    
                    <button 
                    disabled={loading || (!userTextInput?.trim() && !userImgInput)}
                    onClick={addNewPost}
                    type="button"
                    className={`  inline-flex items-center gap-2 rounded-lg bg-blue-400 px-5 py-2 text-sm font-semibold text-white transition-colors ${loading || (!userTextInput?.trim() && !userImgInput)?" ":"cursor-pointer hover:bg-blue-500"} `}
                    >
                    {loading?<Spinner/>:<>
                        <span>Post</span>
                    <svg
                        className=" h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    </>}
                    </button>
                </div>
                {userImgInput && (
                        <div className="bg-gray-300 p-3 mt-3 relative rounded-xl">
                            <img
                                src={URL.createObjectURL(userImgInput)}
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
            </div>
        </>
    )
}
