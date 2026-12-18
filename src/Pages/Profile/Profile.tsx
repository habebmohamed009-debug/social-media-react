import { Avatar, Button, Card, Chip } from "@heroui/react";
import { Bookmark, Camera, FileText, Mail, Users } from "lucide-react";
import PostCard from "../../components/PostCard";
import { useContext} from "react";
import { userContext } from "../../context/UserProfileContext";
import type { IPostCard } from "../../types/postCard";



export default function Profile() {
  const {userData, userPosts, getMyPosts}=useContext(userContext)
  
  return (
    <div className="mx-auto w-full max-w-7xl space-y-4 p-4 sm:p-6">
        <Card className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          {/* Cover Banner */}
          <div className="relative h-52 w-full bg-linear-to-br from-[#0b1323] via-[#243044] to-[#9aa4b3] sm:h-72">
            <Button
              size="sm"
              className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-xl bg-slate-900/55 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-slate-900/75"
            >
              <Camera className="h-4 w-4 shrink-0" strokeWidth={2} />
              Add cover
            </Button>
          </div>

          {/* Overlapping Profile Card */}
          <div className="relative z-10 -mt-20 px-4 pb-6 sm:-mt-28 sm:px-8 sm:pb-8">
            <Card className="rounded-2xl border border-slate-100 bg-white shadow-[0_2px_20px_rgba(15,23,42,0.06)]">
              <Card.Content className="p-5 sm:p-7">
                {/* Top Row: Avatar, User Info & Stats */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  {/* Left: Avatar & Identity */}
                  <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">
                    <Avatar className="h-24 w-24 shrink-0 bg-slate-200/80 sm:h-28 sm:w-28">
                      <Avatar.Fallback className="bg-slate-200/80 text-3xl font-extrabold text-slate-700 sm:text-4xl">
                        <img src={userData?.photo} alt="" />
                      </Avatar.Fallback>
                    </Avatar>

                    <div className="min-w-0">
                      <h1 className="truncate text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        {userData?.name}
                      </h1>
                      <p className="mt-0.5 truncate text-sm font-medium text-slate-500 sm:text-base">
                        {`@${userData?.username}`}
                      </p>

                      <Chip className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                        <Users className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                        Sidpec Posts member
                      </Chip>
                    </div>
                  </div>

                  {/* Right: Follower / Following / Bookmarks Stats */}
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                    <div className="flex min-w-24 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:min-w-28">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px]">
                        Followers
                      </span>
                      <span className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                        {userData?.followersCount}
                      </span>
                    </div>

                    <div className="flex min-w-24 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:min-w-28">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px]">
                        Following
                      </span>
                      <span className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                        {userData?.followingCount}
                      </span>
                    </div>

                    <div className="flex min-w-24 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:min-w-28">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px]">
                        Bookmarks
                      </span>
                      <span className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                        {userData?.bookmarksCount}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: About & Post Counts */}
                <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-5">
                  {/* About Panel */}
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-5 sm:p-6">
                    <h2 className="text-sm font-bold text-slate-900">About</h2>

                    <div className="mt-4 flex flex-col gap-3">
                      <div className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Mail
                          className="h-4 w-4 shrink-0 text-slate-500"
                          strokeWidth={1.9}
                        />
                        <span className="truncate">{userData?.email}</span>
                      </div>

                      <div className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Users
                          className="h-4 w-4 shrink-0 text-slate-500"
                          strokeWidth={1.9}
                        />
                        <span>Active on Sidpec Posts</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Stacked Summary Cards */}
                  <div className="flex flex-col gap-3.5">
                    <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 px-5 py-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-950/80">
                        My Posts
                      </span>
                      <p className="mt-1.5 text-2xl font-extrabold text-slate-900">
                        0
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 px-5 py-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-950/80">
                        Saved Posts
                      </span>
                      <p className="mt-1.5 text-2xl font-extrabold text-slate-900">
                        0
                      </p>
                    </div>
                  </div>
                </div>
              </Card.Content>
            </Card>
          </div>
        </Card>
        {/* Tabs Bar: My Posts / Saved */}
        <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <Card.Content className="flex flex-row items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100/80 p-1">
            <Button
            onClick={()=>{
              getMyPosts()
            }}
              variant="ghost"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-blue-600 shadow-sm hover:bg-white"
            >
              <FileText className="h-4 w-4 shrink-0" strokeWidth={2} />
              My Posts
            </Button>

            <Button
              variant="ghost"
              className="inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-slate-700 hover:bg-slate-200/50 hover:text-slate-900"
            >
              <Bookmark className="h-4 w-4 shrink-0" strokeWidth={2} />
              Saved
            </Button>
          </div>

          <Chip className="flex h-6 min-w-6 items-center justify-center rounded-full bg-blue-50 px-2 text-xs font-bold text-blue-600">
            0
          </Chip>
        </Card.Content>
        </Card>
        {/* Empty State Card */}
        {userPosts?.length==0?<Card className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <Card.Content className="px-5 py-5 sm:px-6">
            <p className="text-sm font-medium text-slate-500">
              You have not posted yet.
            </p>
          </Card.Content>
        </Card>:userPosts?.map((post:IPostCard)=>{
          return <PostCard  post={post} refetchPosts={getMyPosts}/>
        })}
    </div>
  );
}