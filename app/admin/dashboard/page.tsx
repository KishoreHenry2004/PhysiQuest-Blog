import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FileText, MessageSquare, Rss, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { adminCookieName, verifyAdminToken } from "@/lib/auth";
import { categories, posts, seedComments } from "@/lib/content";
import { quizQuestions } from "@/lib/quiz";

export const metadata = buildMetadata({
  title: "Admin Dashboard",
  description: "Protected PhysiQuest publishing and quiz management dashboard.",
  path: "/admin/dashboard"
});

const metrics = [
  { label: "Published posts", value: posts.length, icon: FileText },
  { label: "Topics", value: categories.length, icon: Rss },
  { label: "Comments", value: seedComments.length, icon: MessageSquare },
  { label: "Active quiz questions", value: quizQuestions.filter((question) => question.is_active).length, icon: Users }
];

export default function AdminDashboardPage() {
  const token = cookies().get(adminCookieName)?.value;
  if (!verifyAdminToken(token)) redirect("/admin/login?auth=required");

  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Editorial admin</p>
        <h1>Publish, moderate, and grow PhysiQuest.</h1>
        <p>
          Manage article metadata, review the history ledger, and rotate active weekly quiz questions.
        </p>
        <form action="/api/admin/logout" method="post">
          <button type="submit">Sign out</button>
        </form>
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

      <section className="admin-card admin-form" aria-labelledby="composer-title">
        <h2 id="composer-title">Article composition panel</h2>
        <form>
          <input aria-label="Title" placeholder="Article title" />
          <input aria-label="Slug" placeholder="article-slug" />
          <select aria-label="Category">
            {categories.map((category) => (
              <option key={category.slug}>{category.name}</option>
            ))}
          </select>
          <input aria-label="Graphic link" placeholder="https://example.com/graphic.jpg" />
          <input aria-label="Reading time" placeholder="Reading time override" />
          <textarea aria-label="Article body" placeholder="Markdown, HTML, and $math$ content..." />
          <button type="button">Save draft</button>
        </form>
      </section>

      <section aria-labelledby="workflow-title">
        <div className="section-header">
          <div>
            <p className="kicker">History ledger</p>
            <h2 id="workflow-title">Editorial status</h2>
          </div>
        </div>
        <table className="status-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Topic</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.slug}>
                <td>{post.title}</td>
                <td>{categories.find((category) => category.slug === post.category)?.name}</td>
                <td>{post.status}</td>
                <td>Edit · Delete</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="admin-card">
        <p className="kicker">Quiz rotation field</p>
        <h2>Active weekly batch</h2>
        <p>Week {quizQuestions[0]?.week_id}: {quizQuestions.filter((question) => question.is_active).length} active questions. Toggle controls should persist to the quiz table in production.</p>
      </section>
    </main>
  );
}
