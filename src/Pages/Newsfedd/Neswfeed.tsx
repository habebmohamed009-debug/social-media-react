import { isAxiosError } from "axios";
import PostCard from "../../components/PostCard";
import Sidebar from "../../components/Sidebar";
import SuggestionsSidebar from "../../components/SuggestionsSidebar";
import { getAllPosts } from "../../services/posts.services";
import { useEffect, useState } from "react";
import type { IPostCard } from "../../types/postCard";
import PostSkeleton from "../../components/PostSkeleton";
import AddPost from "../../components/AddPost";

export default function Neswfeed() {
  const[isLoading,setIsLoading]=useState(true)
  const [Posts, setPosts] = useState<IPostCard[]|[]>([])
  async function getPosts() {
    try{
      const{data}=await getAllPosts()
      const allPosts:IPostCard[]=data.data.posts
      console.log(data);
      setPosts(allPosts)

      
    }catch(error){
      if(isAxiosError(error)){
        console.log(error.response);
        
      }
    }finally{
      setIsLoading(false)
    }
    
  }
  useEffect(()=>{
    getPosts()
  },[])
  return (
    <>
      <section>
        <div className="container mx-auto p-5">
          <div className="row gap-4">
            <div className="col-span-2 hidden lg:block">
              <Sidebar/>
            </div>
            <div className="col-span-12 lg:col-span-7 space-y-5 flex flex-col items-center">
                <AddPost refetchPosts={getPosts}/>
                {isLoading?<PostSkeleton/>: Posts.map((post)=>{
                  return <PostCard key={post._id} refetchPosts={getPosts} post={post}/>
                })}
            </div>
            <div className="col-span-3 hidden lg:block">
                <SuggestionsSidebar/>
            </div>
          </div>
        </div>
      </section>
    
    </>
  )
}
