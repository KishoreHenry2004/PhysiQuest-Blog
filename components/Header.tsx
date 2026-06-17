import Link from "next/link";
import { BookOpen, Search, ShieldCheck, UserCircle } from "lucide-react";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="PhysiQuest home">
        <span className="brand-mark">PQ</span>
        <span>
          <strong>PhysiQuest</strong>
          <small>Physics made readable</small>
        </span>
      </Link>
      <nav className="main-nav" aria-label="Primary navigation">
        <Link href="/topics">
          <BookOpen aria-hidden="true" />
          Topics
        </Link>
        <Link href="/search">
          <Search aria-hidden="true" />
          Search
        </Link>
        <Link href="/saved">
          <UserCircle aria-hidden="true" />
          Saved
        </Link>
        <Link href="/admin">
          <ShieldCheck aria-hidden="true" />
          Admin
        </Link>
      </nav>
    </header>
  );
}
