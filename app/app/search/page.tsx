"use client";
import ReducedPost from "@/components/ReducedPost";
import ProfileMini from "@/components/profilemini";
import { prisma } from "@/utils";
import React, { useEffect } from "react";
import { useState } from "react";
import search from "./action";

export default function Search({ params }: { params: { query: string } }) {
  const [postsTab, setActive] = useState(true);

  const handleClick = (posts: boolean) => {
    setActive(posts);
  };

  const [searchQuery, setSearchQuery] = useState(params.query);

  const buttonStyles = {
    active: "text-xl text-indigo-500 border-b-4 border-indigo-500",
    inactive: "text-xl text-slate-800",
  };

  const results = useEffect(() => {
    search(searchQuery);
  }, [searchQuery]);

  return (
    <div className="p-4">
      <div className="py-4">
        <h1 className="text-4xl text-slate-800 font-bold">Search</h1>
      </div>
      <form>
        <input
          type="text"
          name="query"
          placeholder="Search tweets..."
          value={searchQuery}
          className="rounded-full border-2 indigo-600 w-full p-4"
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </form>
      <div className="p-4">
        {/* <HashtagGroup
          hashtags={results.hashtags.map((hashtag) => hashtag.tag.split("#"))}
        /> */}
      </div>
      <div>
        {/* map the results to the relevat card */}
        <h2 className="text-2xl text-slate-800 font-bold">
          {searchQuery ? "Results" : "Search for something"}
        </h2>
      </div>
    </div>
  );
}
