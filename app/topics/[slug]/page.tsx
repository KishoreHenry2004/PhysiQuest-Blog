import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import { categories, getCategory, getPostsByCategory } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

type TopicPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }: TopicPageProps) {
  const category = getCategory(params.slug);
  if (!category) return {};

  return buildMetadata({
    title: category.name,
    description: category.description,
    path: `/topics/${category.slug}`
  });
}

export default function TopicPage({ params }: TopicPageProps) {
  const category = getCategory(params.slug);
  if (!category) notFound();

  const categoryPosts = getPostsByCategory(category.slug);

  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Topic</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </section>
      <section className="card-grid" aria-label={`${category.name} articles`}>
        {categoryPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>
    </main>
  );
}
