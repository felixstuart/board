"use client";

import { DynamicStyleContext } from "@/app/dynamicstylecontext";
import ReducedPost from "@/components/ReducedPost";
import ProfileMini from "@/components/profilemini";
import { DynamicStyle } from "@/dynamicstyleservice";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useContext } from "react";
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";

export default function Page() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");
  const [results, setResults] = useState({ posts: [], profiles: [] });
  const [loading, setLoading] = useState(false);

  const theme = useContext(DynamicStyleContext) as DynamicStyle;

  const handleSearch = useDebouncedCallback((term: string) => {
    console.log(term);
    const params = new URLSearchParams();
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
    setSearchTerm(term);
  }, 300);

  useEffect(() => {
    if (searchTerm !== "" && searchTerm.length > 3) {
      setLoading(true);
    }

    fetch(`/api/search?query=${searchTerm}`)
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        // Assuming the entire response matches the Results structure
        setResults(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [searchTerm]);

  return (
    <main>
      <div className="p-4">
        <div className="pb-4">
          <h1 className="text-4xl text-slate-800 font-bold dark:text-slate-50">
            Search
          </h1>
        </div>

        <div className="flex border-2 border-slate-400 rounded-full p-2 space-x-2">
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-6 text-slate-400"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </div>
          <input
            type="search"
            placeholder="Let's find something"
            onChange={(e) => handleSearch(e.target.value)}
            defaultValue={searchParams.get("query")?.toString()}
            className="w-full h-full outline-none rounded-full px-2 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <br />
        {loading &&
          Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse bg-slate-100 dark:bg-slate-600 rounded-full w-full h-8 mb-2"
            ></div>
          ))}
        {searchTerm && !loading && (
          <div>
            <h2 className="text-2xl text-slate-800 font-semibold dark:text-slate-50">
              Posts
            </h2>
            <div className="p-4 space-y-2">
              {results?.posts?.map((post: any, index) => {
                return (
                  <ReducedPost
                    key={index}
                    profile={post.profile}
                    post={post}
                    theme={theme}
                  />
                );
              })}
            </div>
            <h2 className="text-2xl text-slate-800 font-semibold dark:text-slate-50">
              Profiles
            </h2>
            <div className="p-4 space-y-2">
              {results?.profiles?.map((profile, index) => {
                return <ProfileMini key={index} user={profile} theme={theme} />;
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
