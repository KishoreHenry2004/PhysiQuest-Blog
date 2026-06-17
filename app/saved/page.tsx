import { SavedPostsClient } from "@/components/SavedPostsClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Saved Posts",
  description: "Your saved PhysiQuest physics explainers.",
  path: "/saved"
});

export default function SavedPage() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Reading list</p>
        <h1>Saved explainers.</h1>
        <p>Keep useful articles close while you study, teach, or explore.</p>
      </section>
      <SavedPostsClient />
    </main>
  );
}
