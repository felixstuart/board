"use client";

import { DynamicStyleContext } from "@/app/dynamicstylecontext";
import ReducedPost from "@/components/ReducedPost";
import ProfileMini from "@/components/profilemini";
import PageHeading from "@/components/PageHeading";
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
      <PageHeading
        eyebrow="§ Search"
        title="Find it in the archive."
        subtitle="Searches every post and profile in your school, and nowhere else."
      />
      <div className="px-6 py-6">
        <div className="flex items-center space-x-3 border border-chalk/30 bg-manila px-4 py-3 transition-colors focus-within:border-ditto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5 flex-shrink-0 text-chalk/45"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            type="search"
            placeholder="A name, a hashtag, a half-remembered phrase"
            onChange={(e) => handleSearch(e.target.value)}
            defaultValue={searchParams.get("query")?.toString()}
            className="h-full w-full bg-transparent font-plex text-[0.95rem] text-chalk outline-none placeholder:text-chalk/35"
          />
        </div>

        {loading && (
          <div className="mt-6 space-y-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-8 w-full animate-pulse bg-chalk/10"
              ></div>
            ))}
          </div>
        )}

        {searchTerm && !loading && (
          <div className="mt-10 space-y-10">
            <section>
              <h2 className="border-b-2 border-chalk pb-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk">
                Posts
              </h2>
              <div className="space-y-3 pt-5">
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
            </section>
            <section>
              <h2 className="border-b-2 border-chalk pb-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk">
                Profiles
              </h2>
              <div className="pt-2">
                {results?.profiles?.map((profile, index) => {
                  return (
                    <div
                      key={index}
                      className="border-b border-chalk/15 py-3.5"
                    >
                      <ProfileMini user={profile} theme={theme} />
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
