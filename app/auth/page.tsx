import { LockKeyhole } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hasSupabaseConfig } from "@/lib/supabase";

export const metadata = buildMetadata({
  title: "Sign In",
  description: "Sign in to save PhysiQuest articles and join discussions.",
  path: "/auth"
});

export default function AuthPage() {
  const configured = hasSupabaseConfig();

  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Reader account</p>
        <h1>Sign in to personalize PhysiQuest.</h1>
        <p>
          Accounts unlock saved reading lists, comments, and role-based editorial
          workflows.
        </p>
      </section>
      <section className="auth-panel">
        <h2>
          <LockKeyhole aria-hidden="true" size={20} />
          Supabase authentication
        </h2>
        <p>
          {configured
            ? "Supabase environment variables are configured. Connect this form to your preferred Supabase auth flow next."
            : "Add Supabase values to .env.local to enable email sign-in and persistent user profiles."}
        </p>
        <form>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="reader@example.com" />
          <button type="button">Continue with email</button>
        </form>
      </section>
    </main>
  );
}
