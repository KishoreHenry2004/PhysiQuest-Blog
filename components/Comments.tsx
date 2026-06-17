"use client";

import { useMemo, useState } from "react";
import { MessageSquare } from "lucide-react";
import { seedComments } from "@/lib/content";
import type { Comment } from "@/lib/types";

export function Comments({ postSlug }: { postSlug: string }) {
  const initialComments = useMemo(
    () => seedComments.filter((comment) => comment.postSlug === postSlug),
    [postSlug]
  );
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [body, setBody] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextComment: Comment = {
      id: crypto.randomUUID(),
      postSlug,
      author: "Demo Reader",
      body,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "pending"
    };
    setComments((current) => [nextComment, ...current]);
    setBody("");
  }

  return (
    <section className="comments-panel" aria-labelledby="comments-title">
      <h2 id="comments-title">
        <MessageSquare aria-hidden="true" />
        Discussion
      </h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="comment-body">Add a thoughtful comment</label>
        <textarea
          id="comment-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="What should this explainer clarify next?"
          required
        />
        <button type="submit">Post for review</button>
      </form>
      <div className="comment-list">
        {comments.length ? (
          comments.map((comment) => (
            <article key={comment.id}>
              <strong>{comment.author}</strong>
              <time>{comment.createdAt}</time>
              <p>{comment.body}</p>
              {comment.status === "pending" ? <span>Pending moderation</span> : null}
            </article>
          ))
        ) : (
          <p>No comments yet. Start the discussion.</p>
        )}
      </div>
    </section>
  );
}
