"use client";

import { useEffect, useState } from "react";
import ReducedPost from "@/components/ReducedPost";
import Refresh from "@/components/Refresh";
import LastRefreshed from "@/components/LastRefreshed";

export default function RefreshablePostList({ initialPosts, dynamicStyles }) {
  const [posts, setPosts] = useState(initialPosts);
  const [refreshed, setRefreshed] = useState(false);
  const [loading, setLoading] = useState(false);

  // Function to refresh posts
  const handleRefresh = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/posts/recent"); // Fetch fresh posts from the API
      const newPosts = await response.json();
      setPosts(newPosts);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);

    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts/recent"); // Fetch fresh posts from the API
        const newPosts = await response.json();
        setPosts(newPosts);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [refreshed]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <div className="float-left">
          {/* Last Refreshed Component */}
          <LastRefreshed refreshTrigger={refreshed} />
        </div>
        <div className="float-right">
          {/* Refresh Button */}
          <Refresh setRefreshed={setRefreshed} />
        </div>
      </div>
      {/* Post List */}
      {posts.map((post) => (
        <div key={post.id}>
          <ReducedPost
            profile={post.profile}
            post={post}
            theme={dynamicStyles}
          />
        </div>
      ))}
    </div>
  );
}
