import Link from "next/link";
import type { Category } from "@/lib/types";

export function TopicPill({ category }: { category: Category }) {
  return (
    <Link href={`/topics/${category.slug}`} className="topic-pill">
      <span style={{ backgroundColor: category.color }} aria-hidden="true" />
      {category.name}
    </Link>
  );
}
