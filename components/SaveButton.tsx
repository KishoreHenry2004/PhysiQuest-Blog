"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

export function SaveButton({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("physiquest-saved") || "[]");
    setSaved(savedPosts.includes(slug));
  }, [slug]);

  function toggleSaved() {
    const savedPosts: string[] = JSON.parse(localStorage.getItem("physiquest-saved") || "[]");
    const nextSaved = savedPosts.includes(slug)
      ? savedPosts.filter((item) => item !== slug)
      : [...savedPosts, slug];
    localStorage.setItem("physiquest-saved", JSON.stringify(nextSaved));
    setSaved(nextSaved.includes(slug));
  }

  return (
    <button className="icon-button" type="button" onClick={toggleSaved}>
      {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
      {saved ? "Saved" : "Save"}
    </button>
  );
}
