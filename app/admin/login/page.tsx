import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin Login",
  description: "Secure PhysiQuest administration login.",
  path: "/admin/login"
});

export default function AdminLoginPage({
  searchParams
}: {
  searchParams: { auth?: string };
}) {
  const authMessage =
    searchParams.auth === "required"
      ? "Please sign in before opening the dashboard."
      : searchParams.auth === "failed"
        ? "Those admin credentials were not accepted."
        : "";

  return (
    <main className="page narrow-page">
      <section className="auth-panel">
        <p className="kicker">Protected administration</p>
        <h1>Sign in to manage PhysiQuest.</h1>
        <form action="/api/admin/login" method="post">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" defaultValue="admin@physiquest.local" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required />
          <button type="submit">Open dashboard</button>
        </form>
        {authMessage ? <p role="alert">{authMessage}</p> : null}
      </section>
    </main>
  );
}
