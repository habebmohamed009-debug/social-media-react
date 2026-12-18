import { Link } from "react-router";
import type { IPostCard } from "../types/postCard";
import AddComment from "./AddComment";
import { useContext, useState } from "react";
import { userContext } from "../context/UserProfileContext";
import {Button, Dropdown, Label,AlertDialog} from "@heroui/react";
import { Edit, Trash } from "lucide-react";
import EditPost from "./EditPost";
import { isAxiosError } from "axios";
import { deletePost, likaAndUnlikePost } from "../services/posts.services";
import EditComment from "./EditComment";
import { deleteComment } from "../services/comments.services";


export default function PostCard({post,refetchPosts}:{post:IPostCard,refetchPosts:()=>{}}) {
    const [showAddComment, setShowAddComment] = useState<boolean>(false)
    const {userData}=useContext(userContext)
    const [showEditPost, setShowEditPost] = useState<boolean>(false)
    const [showEditComment, setShowEditComment] = useState<boolean>(false)
    const [showDeletePost, setShowDeletePost] = useState<boolean>(false)
    const [showDeleteComment, setShowDeleteComment] = useState<boolean>(false)
    async function removePost(postId:string) {
        try {
            const {data}=await deletePost(postId)
            console.log(data);
            if(data.success){
                setShowDeletePost(false)
                refetchPosts()
            }
            
        } catch (error) {
            (isAxiosError(error)&&console.log(error.response))
        }
        
    }
    async function removeComment(postId:string) {
        try {
            const commentId=post.topComment._id
            const {data}=await deleteComment(postId,commentId)
            console.log(data);
            if(data.success){
                setShowDeleteComment(false)
                refetchPosts()
            }
            
        } catch (error) {
            (isAxiosError(error)&&console.log(error.response))
        }
        
    }
    async function reactPost(postId:string) {
        try {
            const {data}=await likaAndUnlikePost(postId)
            console.log(data);
            if(data.success){
                refetchPosts()
            }
            
        } catch (error) {
            (isAxiosError(error)&&console.log(error.response))
        }
        
    }
    return (
        <>
            <article className="w-full  rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
                {/* 1. Post Creator Header */}
                <div className="flex items-start justify-between gap-3 p-4 pb-3">
                    <div className="flex items-center gap-3 min-w-0">
                    <img
                        src={post.user.photo}
                        alt={post.user.name}
                        className="h-11 w-11 rounded-full object-cover border border-slate-200 shrink-0"
                    />

                    <div className="min-w-0">
                        <h3 className="text-[15px] font-bold text-slate-900 truncate leading-snug">
                        {post.user.name}
                        </h3>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                        <span className="font-medium text-slate-600">{post.user.username}</span>
                        <span>•</span>
                        <span>{new Date(post.createdAt).toLocaleString("en-us",{
                            dateStyle:"medium",
                            timeStyle:"long"
                        })}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                            <svg
                            className="h-3.5 w-3.5 text-slate-500"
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
                            {post.privacy}
                        </span>
                        </div>
                    </div>
                    </div>
                    {userData?._id==post.user._id && <Dropdown>
                        <Button  aria-label="Menu" variant="ghost">
                            <svg
                        className=" cursor-pointer h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <circle cx="5" cy="12" r="1.75" />
                        <circle cx="12" cy="12" r="1.75" />
                        <circle cx="19" cy="12" r="1.75" />
                    </svg>
                        </Button>
                        <Dropdown.Popover>
                            <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                            <Dropdown.Item id="copy-link" textValue="Copy link">
                                <Label>save post</Label>
                            </Dropdown.Item>
                            <Dropdown.Item onClick={()=>{
                                setShowEditPost(true)
                            }} id="edit-file" textValue="Edit file">
                                <Label>Edit post</Label>
                            </Dropdown.Item>
                            <Dropdown.Item onClick={()=>{
                                setShowDeletePost(true)
                            }} id="delete-file" textValue="Delete file" variant="danger">
                                <Label>Delete post</Label>
                            </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </Dropdown>}
                </div>
                <AlertDialog isOpen={showDeletePost}>
                    <AlertDialog.Backdrop>
                        <AlertDialog.Container>
                        <AlertDialog.Dialog className="sm:max-w-100">
                            <AlertDialog.CloseTrigger onClick={()=>{
                                setShowDeletePost(false)
                            }} />
                            <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>Delete post permanently?</AlertDialog.Heading>
                            </AlertDialog.Header>
                            <AlertDialog.Body>
                            <p>
                                This post will be permanently deleted! 
                            </p>
                            </AlertDialog.Body>
                            <AlertDialog.Footer>
                            <Button onClick={()=>{
                                setShowDeletePost(false)
                            }} slot="close" variant="tertiary">
                                Cancel
                            </Button>
                            <Button onClick={()=>{
                                removePost(post._id)
                            }}  slot="close" variant="danger">
                                Delete post
                            </Button>
                            </AlertDialog.Footer>
                        </AlertDialog.Dialog>
                        </AlertDialog.Container>
                    </AlertDialog.Backdrop>
                </AlertDialog>            
                {/* 2. Post Description (Body) */}
                {showEditPost?<EditPost post={post} setShowEditPost={setShowEditPost} refetchPosts={refetchPosts}/>:<>
                            <div className="px-4 pb-3">
                    <p className="text-[15px] leading-relaxed text-slate-800">
                    {post.body}
                    </p>
                </div>

                {/* 3. Post Image*/}
                <div className="w-full bg-slate-100 border-y border-slate-100">
                    {post.image && <img
                    src={post.image}
                    alt="Laptop workspace setup"
                    className="w-full max-h-110 object-cover"
                    />}
                </div>
                </>}
                 
                
                {/* 4. Engagement Counts & View Details Button */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                        <svg
                        className="h-3 w-3"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        >
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                        </svg>
                    </span>
                    <span className="font-medium text-slate-600">{post.likesCount}</span>
                    </div>

                    <div className="flex items-center gap-3">
                    <span>{post.commentsCount} comments</span>
                    <span>{post.sharesCount} shares</span>
                    <Link to={`/post-details/${post._id}`}
                        type="button"
                        className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                    >
                        View details
                    </Link>
                    </div>
                </div>

                {/* 5. Action Buttons (Like, Comment, Share) */}
                <div className="grid grid-cols-3 border-y border-slate-100 px-2 py-1">
                    <button
                    onClick={()=>{
                        reactPost(post._id)
                    }}
                    type="button"
                    className={` cursor-pointer flex items-center w-fit justify-self-center p-5 justify-center gap-2 ${post.likes.includes(userData?._id!)&&"bg-blue-500 text-white"} rounded-xl py-2 text-sm font-semibold text-slate-600  transition-colors`}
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
                    onClick={()=>{
                        setShowAddComment(!showAddComment)
                    }}
                    className="cursor-pointer flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                    >
                    <svg
                        className="h-4 w-4 "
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
                    className="flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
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

                {/* 6. Top Comment Section & Show More Comments */}
                {post.topComment &&<div className="bg-slate-50/60 p-4 pt-3 flex flex-col gap-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Top Comment
                    </span>

                    <div className="flex items-start gap-2.5">
                        <img
                            src={post.topComment.commentCreator.photo}
                            alt={post.topComment.commentCreator.name}
                            className="h-8 w-8 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
                        />

                        <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between  rounded-2xl bg-slate-100 px-3.5 py-2">
                                <div className="flex-1 mt-2">
                                    <p className="text-xs font-bold text-slate-900">{post.topComment.commentCreator.name}</p>
                                    <p className="text-sm text-slate-700 leading-snug mt-4">
                                        {post.topComment.content}
                                    </p>
                                    {post.topComment.image && (
                                                <img
                                                src={post.topComment.image}
                                                alt="Comment attachment"
                                                className="max-h-60 w-full rounded-xl object-contain"
                                                />
                                            )}
                                </div>
                                {userData?._id==post.topComment.commentCreator._id && <Dropdown>
                                    <Button  aria-label="Menu" variant="ghost">
                                        <svg
                                            className=" cursor-pointer h-5 w-5"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <circle cx="5" cy="12" r="1.75" />
                                            <circle cx="12" cy="12" r="1.75" />
                                            <circle cx="19" cy="12" r="1.75" />
                                        </svg>
                                    </Button>
                                    <Dropdown.Popover >
                                        <Dropdown.Menu  onAction={(key) => console.log(`Selected: ${key}`)}>
                                        <Dropdown.Item onClick={()=>{
                                            setShowEditComment(true)
                                        }} className="flex justify-between " id="edit-file" textValue="Edit file">
                                            <Label>Edit comment</Label>
                                            <Edit size={15} color="blue"/>
                                        </Dropdown.Item>
                                        <Dropdown.Item onClick={()=>{
                                            setShowDeleteComment(true)
                                        }} className="flex justify-between " id="delete-file" textValue="Delete file" variant="danger">
                                            <Label >Delete comment </Label>
                                            <Trash size={15} color="red" />
                                        </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown.Popover>
                                </Dropdown>}
                            </div>
                            <AlertDialog isOpen={showDeleteComment}>
                                <AlertDialog.Backdrop>
                                    <AlertDialog.Container>
                                    <AlertDialog.Dialog className="sm:max-w-100">
                                        <AlertDialog.CloseTrigger onClick={()=>{
                                            setShowDeleteComment(false)
                                        }} />
                                        <AlertDialog.Header>
                                        <AlertDialog.Icon status="danger" />
                                        <AlertDialog.Heading>Delete comment permanently?</AlertDialog.Heading>
                                        </AlertDialog.Header>
                                        <AlertDialog.Body>
                                        <p>
                                            This comment will be permanently deleted! 
                                        </p>
                                        </AlertDialog.Body>
                                        <AlertDialog.Footer>
                                        <Button onClick={()=>{
                                            setShowDeleteComment(false)
                                        }} slot="close" variant="tertiary">
                                            Cancel
                                        </Button>
                                        <Button onClick={()=>{
                                            removeComment(post._id)
                                        }}  slot="close" variant="danger">
                                            Delete comment
                                        </Button>
                                        </AlertDialog.Footer>
                                    </AlertDialog.Dialog>
                                    </AlertDialog.Container>
                                </AlertDialog.Backdrop>
                            </AlertDialog>
                            <div className="flex items-center gap-3 px-2 pt-1 text-[11px] font-medium text-slate-500">
                                <span>
                                    {new Date(post.topComment.createdAt).toLocaleString("en-us",{
                                    dateStyle:"medium",
                                    timeStyle:"medium"
                                    })}
                                </span>
                                <button
                                    type="button"
                                    className="hover:text-slate-800 hover:underline"
                                >
                                    Like
                                </button>
                                <button
                                    type="button"
                                    className="hover:text-slate-800 hover:underline"
                                >
                                    Reply
                                </button>
                            </div>
                        </div>
                    </div>

                    <button
                    type="button"
                    className="self-start text-xs font-semibold text-slate-600 hover:text-blue-600 hover:underline transition-colors pt-0.5"
                    >
                    Show more comments
                    </button>
                </div>}
                {showEditComment && <EditComment setShowEditComment={setShowEditComment} refetchPosts={refetchPosts}  post={post}/>}
                {showAddComment && <AddComment refetchPosts={refetchPosts}  postId={post._id}/>}
            </article>
        </>
    )
}
