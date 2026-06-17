import { Search } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import { buildMetadata } from "@/lib/seo";
import { searchPosts } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Search",
  description: "Search PhysiQuest physics explainers by topic, concept, or tag.",
  path: "/search"
});

type SearchPageProps = {
  searchParams: {
    q?: string;
  };
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || "";
  const results = searchPosts(query);

  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Search</p>
        <h1>Find a physics explainer.</h1>
        <p>Search by topic, phenomenon, mission, or concept.</p>
      </section>
      <form className="search-form" action="/search">
        <input name="q" defaultValue={query} placeholder="Try black holes, quantum, telescopes..." />
        <button type="submit">
          <Search aria-hidden="true" size={18} />
          Search
        </button>
      </form>
      <section className="card-grid" aria-label="Search results">
        {results.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>
    </main>
  );
}
