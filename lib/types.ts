export type UserRole = "reader" | "author" | "editor" | "admin";

export type Category = {
  slug: string;
  name: string;
  description: string;
  color: string;
};

export type PostStatus = "draft" | "review" | "published";

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  tags: string[];
  status: PostStatus;
  featured: boolean;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
};

export type Comment = {
  id: string;
  postSlug: string;
  author: string;
  body: string;
  createdAt: string;
  status: "visible" | "pending" | "hidden";
};
