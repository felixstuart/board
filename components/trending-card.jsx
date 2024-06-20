import React from 'react'
// import { EllipsisHorizontalIcon as More } from "@heroicons/react/24/outline"


export const TrendingCard = () => {
    return (
        <div className="bg-slate-50 rounded-lg items-center p-4 flex-nowrap flow-root justify-center w-full">
            <div className="float-left">
                <h2 className="dark:text-white text-lg text-slate-700">Celtics @ Raptors</h2>
                <p className="dark:slate-50 text-slate-500">1.7k Posts</p>
            </div>
            <div className="self-left px-4 float-right">
                {/* <More className="h-6 w-6 text-slate-700" /> */}
            </div>
        </div>
    )
}