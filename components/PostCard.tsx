import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { getCategory } from "@/lib/content";
import type { Post } from "@/lib/types";

type PostCardProps = {
  post: Post;
  priority?: boolean;
};

export function PostCard({ post, priority = false }: PostCardProps) {
  const category = getCategory(post.category);

  return (
    <article className="post-card">
      <Link href={`/articles/${post.slug}`} className="post-card-image" aria-label={post.title}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
        />
      </Link>
      <div className="post-card-body">
        {category ? (
          <Link className="eyebrow" href={`/topics/${category.slug}`}>
            {category.name}
          </Link>
        ) : null}
        <h2>
          <Link href={`/articles/${post.slug}`}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
        <div className="meta-row">
          <span>{post.author}</span>
          <span>
            <Clock size={16} aria-hidden="true" />
            {post.readingMinutes} min
          </span>
        </div>
      </div>
    </article>
  );
}
