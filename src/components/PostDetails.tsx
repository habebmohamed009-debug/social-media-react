import { Link, useParams } from "react-router"
import { getSinglePost } from "../services/posts.services"
import { isAxiosError } from "axios"
import { useEffect, useState } from "react"
import type { IPostCard } from "../types/postCard"
import { getPostComments } from "../services/comments.services"
import type { IpostComment } from "../types/comments"

export default function PostDetails() {
    const {postId}=useParams()
    const [postCommentsArray,setPostCommentsArray]=useState<IpostComment[]>()
    const [postDetailsData, setPostDetailsData] = useState<IPostCard>()
    async function getPostDetails(postId:string) {
        try {
            const {data}=await getSinglePost(postId)
            const postDetails:IPostCard=data.data.post
            console.log(postDetails);
            
            setPostDetailsData(postDetails)
            
        } catch (error) {
            if(isAxiosError(error)){
                console.log(error.response);
            }
        }
        
    }
    async function getComments(postId:string) {
        try {
            const{data}=await getPostComments(postId)
            const postComments:IpostComment[]=data.data.comments
            setPostCommentsArray(postComments)

        } catch (error) {
            if(isAxiosError(error)){
                console.log(error);
                
            }
        }
        
    }
    useEffect(()=>{
        getPostDetails(postId!)
        getComments(postId!)
    },[])
    return (
        <>
            <div className=" inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-6">
            <Link to={"/home"}
                        type="button"
                        aria-label="Close post details"
                        className="absolute top-22.5 left-4 z-9999 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md transition-colors hover:bg-white"
                    >
                        <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </Link>
                <div className={`grid h-[92vh] w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl ${postDetailsData?.image && "lg:grid-cols-[1fr_400px]"}`}>
                    {/* Left Side: Dark Media Viewer */}
                    {postDetailsData?.image &&<div className="relative flex h-64 items-center justify-center bg-neutral-950 sm:h-96 lg:h-full">
                    

                    <img
                        src={postDetailsData?.image}
                        alt={postDetailsData?.body}
                        className="h-full w-full object-contain"
                    />
                    </div>}

                    {/* Right Side: Post Info, Actions & Comments */}
                    <div className="flex h-full min-h-0 flex-col border-l border-slate-200 bg-white">
                    {/* Post Creator Header */}
                    <div className="flex items-start justify-between gap-3 p-4 pb-3">
                        <div className="flex min-w-0 items-center gap-3">
                        <img
                            src={postDetailsData?.user.photo}
                            alt={postDetailsData?.user.name}
                            className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover"
                        />

                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-slate-900">
                            {postDetailsData?.user.name}
                            </h3>
                            <p className="truncate text-xs text-slate-500">@mostafa</p>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                            <span>{new Date(postDetailsData?.createdAt!).toLocaleString("en-us",{
                            dateStyle:"medium",
                            timeStyle:"medium"
                        })}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                                <svg
                                className="h-3 w-3"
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
                                {postDetailsData?.privacy}
                            </span>
                            </div>
                        </div>
                        </div>

                        <button
                        type="button"
                        aria-label="Post options"
                        className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                        >
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="5" cy="12" r="1.75" />
                            <circle cx="12" cy="12" r="1.75" />
                            <circle cx="19" cy="12" r="1.75" />
                        </svg>
                        </button>
                    </div>

                    {/* Post Description */}
                    <div className="px-4 pb-3">
                        <p className="text-sm leading-relaxed text-slate-800">
                        {postDetailsData?.body}
                        </p>
                    </div>

                    {/* Engagement Stats */}
                    <div className="flex items-center justify-between px-4 py-2.5 text-xs text-slate-500">
                        <div className="flex items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                            </svg>
                        </span>
                        <span className="font-medium text-slate-600">{postDetailsData?.likesCount}</span>
                        </div>

                        <div className="flex items-center gap-3">
                        <span>{postDetailsData?.commentsCount} comments</span>
                        <span>{postDetailsData?.sharesCount} shares</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-3 border-y border-slate-100 px-2 py-1">
                        <button
                        type="button"
                        className="flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                        >
                        <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M7 10v12" />
                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                        </svg>
                        <span>Like</span>
                        </button>

                        <button
                        type="button"
                        className="flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                        >
                        <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        <span>Comment</span>
                        </button>

                        <button
                        type="button"
                        className="flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                        >
                        <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="18" cy="5" r="3" />
                            <circle cx="6" cy="12" r="3" />
                            <circle cx="18" cy="19" r="3" />
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                        </svg>
                        <span>Share</span>
                        </button>
                    </div>

                    {/* Scrollable Comments List */}
                    <div className="flex-1 space-y-4 overflow-y-auto px-4 py-3.5">
                        {/* Comment 1 */}
                        {postCommentsArray?.map((comment:IpostComment)=>{
                            return <div className="flex items-start gap-2.5">
                        <img
                            src={comment.commentCreator.photo}
                            alt={comment.commentCreator.name}
                            className="mt-0.5 h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-slate-900">{comment.commentCreator.name}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                            {comment.content}
                            </p>
                            <div className="mt-1 flex items-center gap-3 text-[11px] font-medium text-slate-400">
                            <button
                                type="button"
                                className="hover:text-slate-700 hover:underline"
                            >
                                Like
                            </button>
                            <button
                                type="button"
                                className="hover:text-slate-700 hover:underline"
                            >
                                Reply
                            </button>
                            <span>{new Date(comment.createdAt).toLocaleString("en-us",{
                                dateStyle:"medium",
                                timeStyle:"medium"
                            })}</span>
                            </div>
                        </div>
                        </div>
                        })}
                        
                    </div>

                    {/* Bottom Write a Comment Bar */}
                    <div className="flex items-center gap-2.5 border-t border-slate-100 bg-white p-3">
                        <img
                        src="https://i.pravatar.cc/150?u=mostafa"
                        alt="Current user"
                        className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover"
                        />

                        <div className="flex flex-1 items-center rounded-full bg-slate-100 px-3.5 py-2">
                        <input
                            type="text"
                            placeholder="Write a comment..."
                            className="w-full bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none"
                        />
                        <button
                            type="button"
                            aria-label="Add emoji"
                            className="ml-2 shrink-0 text-slate-400 transition-colors hover:text-slate-600"
                        >
                            <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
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
                    </div>
                    </div>
                </div>
            </div>
        </>
    )
}
