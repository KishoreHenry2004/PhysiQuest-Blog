import { Search } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import { buildMetadata } from "@/lib/seo";
import { categories, searchPosts } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Search",
  description: "Search PhysiQuest physics explainers by topic, concept, or tag.",
  path: "/search"
});

type SearchPageProps = {
  searchParams: {
    q?: string;
    category?: string;
  };
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || "";
  const selectedCategory = searchParams.category || "all";
  const results = searchPosts(query).filter(
    (post) => selectedCategory === "all" || post.category === selectedCategory
  );

  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Search</p>
        <h1>Find a physics explainer.</h1>
        <p>Search by topic, phenomenon, mission, or concept.</p>
      </section>
      <form className="search-form" action="/search">
        <input name="q" defaultValue={query} placeholder="Try black holes, quantum, telescopes..." />
        <select name="category" defaultValue={selectedCategory} aria-label="Filter by category">
          <option value="all">All disciplines</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
        <button type="submit">
          <Search aria-hidden="true" size={18} />
          Search
        </button>
      </form>
      <div className="topic-strip" aria-label="Fast category filters">
        <a className="topic-pill" href={`/search?q=${encodeURIComponent(query)}`}>
          All
        </a>
        {categories.slice(0, 5).map((category) => (
          <a
            className="topic-pill"
            key={category.slug}
            href={`/search?q=${encodeURIComponent(query)}&category=${category.slug}`}
          >
            <span style={{ background: category.color }} />
            {category.name}
          </a>
        ))}
      </div>
      <section className="card-grid" aria-label="Search results">
        {results.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>
    </main>
  );
}
