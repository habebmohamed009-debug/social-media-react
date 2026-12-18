

export default function PostSkeleton() {
    return (
        <>
            {[0,1,2].map(()=>{
                return <article
        aria-hidden="true"
        className="w-full max-w-2xl rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden animate-pulse"
        >
        {/* 1. Post Creator Header Skeleton */}
        <div className="flex items-start justify-between gap-3 p-4 pb-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="h-11 w-11 rounded-full bg-slate-200 shrink-0" />

            <div className="space-y-2 flex-1 max-w-55">
                <div className="h-4 w-3/4 rounded-md bg-slate-200" />
                <div className="h-3 w-full rounded-md bg-slate-100" />
            </div>
            </div>

            <div className="h-8 w-8 rounded-full bg-slate-100 shrink-0" />
        </div>

        {/* 2. Post Description Skeleton */}
        <div className="px-4 pb-3 space-y-2">
            <div className="h-3.5 w-full rounded-md bg-slate-200" />
            <div className="h-3.5 w-11/12 rounded-md bg-slate-200" />
            <div className="h-3.5 w-2/3 rounded-md bg-slate-100" />
        </div>

        {/* 3. Post Image Skeleton */}
        <div className="w-full h-72 sm:h-80 bg-slate-200/80 border-y border-slate-100" />

        {/* 4. Engagement Counts & View Details Skeleton */}
        <div className="flex items-center justify-between gap-2 px-4 py-3">
            <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-slate-200" />
            <div className="h-3 w-8 rounded-md bg-slate-200" />
            </div>

            <div className="flex items-center gap-3">
            <div className="h-3 w-16 rounded-md bg-slate-100" />
            <div className="h-3 w-14 rounded-md bg-slate-100" />
            <div className="h-3 w-20 rounded-md bg-slate-200" />
            </div>
        </div>

        {/* 5. Action Buttons Skeleton */}
        <div className="grid grid-cols-3 gap-2 border-y border-slate-100 px-3 py-2">
            <div className="h-8 rounded-xl bg-slate-100" />
            <div className="h-8 rounded-xl bg-slate-100" />
            <div className="h-8 rounded-xl bg-slate-100" />
        </div>

        {/* 6. Top Comment Section Skeleton */}
        <div className="bg-slate-50/60 p-4 pt-3 flex flex-col gap-2.5">
            <div className="h-2.5 w-20 rounded-md bg-slate-200" />

            <div className="flex items-start gap-2.5">
            <div className="h-8 w-8 rounded-full bg-slate-200 shrink-0 mt-0.5" />

            <div className="flex-1 min-w-0">
                <div className="w-full max-w-sm rounded-2xl bg-slate-200/70 px-3.5 py-2.5 space-y-2">
                <div className="h-3 w-24 rounded-md bg-slate-300/70" />
                <div className="h-3.5 w-full rounded-md bg-slate-300/60" />
                <div className="h-3.5 w-4/5 rounded-md bg-slate-300/60" />
                </div>

                <div className="flex items-center gap-3 px-2 pt-1.5">
                <div className="h-2.5 w-10 rounded-md bg-slate-200" />
                <div className="h-2.5 w-7 rounded-md bg-slate-200" />
                <div className="h-2.5 w-8 rounded-md bg-slate-200" />
                </div>
            </div>
            </div>

            <div className="h-3 w-32 rounded-md bg-slate-200 mt-0.5" />
        </div>
            </article>
            })}
        </>
    )
}
