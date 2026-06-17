import { FileText, MessageSquare, Rss, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { categories, posts, seedComments } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Admin",
  description: "Role-based PhysiQuest publishing and moderation dashboard.",
  path: "/admin"
});

const metrics = [
  { label: "Published posts", value: posts.length, icon: FileText },
  { label: "Topics", value: categories.length, icon: Rss },
  { label: "Comments", value: seedComments.length, icon: MessageSquare },
  { label: "Roles", value: 4, icon: Users }
];

export default function AdminPage() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Editorial admin</p>
        <h1>Publish, moderate, and grow PhysiQuest.</h1>
        <p>
          This dashboard models author, editor, and admin workflows. Supabase row-level
          security should enforce these permissions when connected.
        </p>
      </section>

      <section className="admin-grid" aria-label="Admin metrics">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article className="admin-card" key={metric.label}>
              <Icon aria-hidden="true" />
              <strong>{metric.value}</strong>
              <p>{metric.label}</p>
            </article>
          );
        })}
      </section>

      <section aria-labelledby="workflow-title">
        <div className="section-header">
          <div>
            <p className="kicker">Workflow</p>
            <h2 id="workflow-title">Editorial status</h2>
          </div>
        </div>
        <table className="status-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Topic</th>
              <th>Status</th>
              <th>Role action</th>
            </tr>
          </thead>
          <tbody>
            {posts.slice(0, 7).map((post) => (
              <tr key={post.slug}>
                <td>{post.title}</td>
                <td>{categories.find((category) => category.slug === post.category)?.name}</td>
                <td>{post.status}</td>
                <td>Editor/Admin publish and moderate</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
