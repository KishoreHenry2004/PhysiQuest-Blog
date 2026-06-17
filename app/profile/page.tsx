import { UserCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Profile",
  description: "Manage your PhysiQuest reader profile.",
  path: "/profile"
});

export default function ProfilePage() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Profile</p>
        <h1>Your reader profile.</h1>
        <p>Supabase profiles will store display names, bios, roles, and preferences.</p>
      </section>
      <section className="auth-panel">
        <h2>
          <UserCircle aria-hidden="true" size={20} />
          Demo Reader
        </h2>
        <p>Role: reader</p>
        <p>
          This placeholder profile demonstrates where authenticated reader data will
          appear after Supabase auth is connected.
        </p>
      </section>
    </main>
  );
}
