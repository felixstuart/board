import React from 'react'
// import { EllipsisHorizontalIcon as More } from "@heroicons/react/24/outline"


export const TrendingCard = () => {
    return (
        <div className="w-full flex-nowrap flow-root items-center justify-center border border-chalk/25 bg-manila-deep/40 p-4">
            <div className="float-left">
                <h2 className="font-display text-lg font-bold text-chalk">Celtics @ Raptors</h2>
                <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/50">1.7k Posts</p>
            </div>
            <div className="self-left px-4 float-right">
                {/* <More className="h-6 w-6 text-slate-700" /> */}
            </div>
        </div>
    )
}