"use client";

import { useEffect, useState } from "react";
import { posts } from "@/lib/content";
import { PostCard } from "./PostCard";

export function SavedPostsClient() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    setSavedSlugs(JSON.parse(localStorage.getItem("physiquest-saved") || "[]"));
  }, []);

  const savedPosts = posts.filter((post) => savedSlugs.includes(post.slug));

  return (
    <div className="card-grid">
      {savedPosts.length ? (
        savedPosts.map((post) => <PostCard key={post.slug} post={post} />)
      ) : (
        <div className="empty-state">
          <h2>No saved posts yet</h2>
          <p>Use the save button on article pages to build your personal reading list.</p>
        </div>
      )}
    </div>
  );
}
