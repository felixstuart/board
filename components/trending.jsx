import React from "react"

import { TrendingCard } from "./trending-card"
export const Trending = () => {
    return (
        <div className="space-y-4">
            <h1 className="font-display text-4xl font-black tracking-[-0.035em] text-chalk">Trending</h1>
            <TrendingCard />
            <TrendingCard />
            <TrendingCard />
        </div>
    )
}