import Link from "next/link";
import { categories, siteConfig } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h2>{siteConfig.name}</h2>
        <p>
          Story-led physics explainers for students, teachers, and curious readers.
        </p>
      </div>
      <div className="footer-grid">
        {categories.slice(0, 6).map((category) => (
          <Link key={category.slug} href={`/topics/${category.slug}`}>
            {category.name}
          </Link>
        ))}
      </div>
    </footer>
  );
}
