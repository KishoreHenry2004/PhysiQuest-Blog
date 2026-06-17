import type { MetadataRoute } from "next";
import { categories, posts, siteConfig } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/topics", "/search", "/auth", "/saved", "/profile", "/admin"].map(
    (path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date()
    })
  );

  const topicRoutes = categories.map((category) => ({
    url: `${siteConfig.url}/topics/${category.slug}`,
    lastModified: new Date()
  }));

  const articleRoutes = posts.map((post) => ({
    url: `${siteConfig.url}/articles/${post.slug}`,
    lastModified: new Date(post.publishedAt)
  }));

  return [...staticRoutes, ...topicRoutes, ...articleRoutes];
}
