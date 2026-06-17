import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { Comments } from "@/components/Comments";
import { PostCard } from "@/components/PostCard";
import { SaveButton } from "@/components/SaveButton";
import { getCategory, getPost, getRelatedPosts, posts, siteConfig } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: ArticlePageProps) {
  const post = getPost(params.slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/articles/${post.slug}`,
    image: post.image
  });
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const category = getCategory(post.category);
  const relatedPosts = getRelatedPosts(post);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      "@type": "Organization",
      name: post.author
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name
    },
    datePublished: post.publishedAt,
    mainEntityOfPage: `${siteConfig.url}/articles/${post.slug}`
  };

  return (
    <main className="page">
      <article>
        <header className="article-header">
          <p className="kicker">
            {category ? (
              <Link href={`/topics/${category.slug}`}>{category.name}</Link>
            ) : (
              "Article"
            )}
          </p>
          <h1>{post.title}</h1>
          <p>{post.subtitle}</p>
          <div className="meta-row">
            <span>
              <CalendarDays aria-hidden="true" size={16} />
              {post.publishedAt}
            </span>
            <span>
              <Clock aria-hidden="true" size={16} />
              {post.readingMinutes} min read
            </span>
          </div>
        </header>

        <div className="article-hero-image">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 1180px) 100vw, 1180px"
            priority
          />
        </div>

        <div className="article-shell">
          <div>
            <section className="article-body">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </section>
              ))}
            </section>
            <Comments postSlug={post.slug} />
          </div>

          <aside className="article-sidebar" aria-label="Article tools">
            <div className="admin-card">
              <h2>Reading tools</h2>
              <div className="article-actions">
                <SaveButton slug={post.slug} />
              </div>
              <p>
                Supabase can persist this action per authenticated reader once credentials
                are configured.
              </p>
            </div>
            <div className="admin-card">
              <h2>Tags</h2>
              <div className="topic-strip">
                {post.tags.map((tag) => (
                  <span key={tag} className="topic-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      {relatedPosts.length ? (
        <section aria-labelledby="related-title">
          <div className="section-header">
            <h2 id="related-title">Related reading</h2>
          </div>
          <div className="card-grid">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  );
}
