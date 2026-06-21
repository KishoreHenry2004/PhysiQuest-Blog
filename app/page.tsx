import Link from "next/link";
import { ArrowRight, Telescope } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PostCard } from "@/components/PostCard";
import { TodayInScience } from "@/components/TodayInScience";
import { TopicPill } from "@/components/TopicPill";
import { categories, posts } from "@/lib/content";

export default function HomePage() {
  const featured = posts.filter((post) => post.featured);
  const latest = posts.slice().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <main className="page">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="kicker">Physics, clearly explained</p>
          <h1 id="home-title">Understand the universe one story at a time.</h1>
          <p>
            PhysiQuest turns modern physics breakthroughs into visual, readable explainers
            for students, educators, and curious minds.
          </p>
          <div className="hero-actions">
            <Link className="button-link" href="/search">
              Explore articles
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="secondary-link" href="/topics">
              Browse topics
            </Link>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="A stylized cosmic diagram with orbital paths and article themes.">
          <div className="visual-caption">
            <span>Black holes</span>
            <span>Quantum ideas</span>
            <span>Space missions</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="topics-title">
        <div className="section-header">
          <div>
            <p className="kicker">Topic map</p>
            <h2 id="topics-title">Follow your curiosity</h2>
          </div>
          <Telescope aria-hidden="true" />
        </div>
        <div className="topic-strip">
          {categories.map((category) => (
            <TopicPill key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-title">
        <div className="section-header">
          <div>
            <p className="kicker">Featured explainers</p>
            <h2 id="featured-title">Start here</h2>
          </div>
          <Link className="secondary-link" href="/search">
            View all
          </Link>
        </div>
        <div className="card-grid">
          {featured.map((post, index) => (
            <PostCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      </section>

      <TodayInScience />

      <section className="newsletter-panel" aria-label="Newsletter">
        <NewsletterForm />
      </section>

      <section aria-labelledby="latest-title">
        <div className="section-header">
          <div>
            <p className="kicker">Latest skeleton posts</p>
            <h2 id="latest-title">Ready for full explainers</h2>
          </div>
        </div>
        <div className="card-grid">
          {latest.slice(0, 6).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
