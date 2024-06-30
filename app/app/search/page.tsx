"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";

export default function Page() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");
  const [results, setResults] = useState({ posts: [], profiles: [] });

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
    fetch(`/api/search?query=${searchTerm}`)
      .then((res) => res.json())
      .then((data) => {
        // Assuming the entire response matches the Results structure
        setResults(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [searchTerm]);

  return (
    <main>
      <h1>Search</h1>
      <div>
        <input
          type="search"
          placeholder="Let's find something"
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={searchParams.get("query")?.toString()}
        />
      </div>
      <br />
      <div>
        <h2>Posts</h2>
        {results?.posts?.map((post, index) => {
          return <div key={index}>{post.data}</div>;
        })}
        <h2>Profiles</h2>
        {results?.profiles?.map((profile, index) => {
          return <div key={index}>{profile.username}</div>;
        })}
      </div>
    </main>
  );
}
