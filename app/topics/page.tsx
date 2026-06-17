import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { categories, getPostsByCategory } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Topics",
  description: "Browse PhysiQuest explainers by physics topic.",
  path: "/topics"
});

export default function TopicsPage() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Topics</p>
        <h1>Choose a physics pathway.</h1>
        <p>
          Explore structured topic areas built for storytelling, clarity, and visual
          learning.
        </p>
      </section>
      <section className="topic-grid" aria-label="Physics topics">
        {categories.map((category) => (
          <Link key={category.slug} href={`/topics/${category.slug}`} className="topic-card">
            <span className="topic-pill">
              <span style={{ backgroundColor: category.color }} aria-hidden="true" />
              {category.name}
            </span>
            <p>{category.description}</p>
            <strong>{getPostsByCategory(category.slug).length} articles</strong>
          </Link>
        ))}
      </section>
    </main>
  );
}
