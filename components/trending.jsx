import React from "react"

import { TrendingCard } from "./trending-card"
export const Trending = () => {
    return (
        <div className="space-y-4">
            <h1 className="text-4xl font-bold text-slate-800">Trending</h1>
            <TrendingCard />
            <TrendingCard />
            <TrendingCard />
        </div>
    )
}