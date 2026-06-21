import { QuizClient } from "@/components/QuizClient";
import { buildMetadata } from "@/lib/seo";
import { getActiveQuizQuestions } from "@/lib/quiz";

export const metadata = buildMetadata({
  title: "Physics Quiz",
  description: "A 10-question interactive physics quiz with mathematical explanations.",
  path: "/quiz"
});

export default function QuizPage() {
  return (
    <main className="page narrow-page">
      <section className="page-intro">
        <p className="kicker">Interactive quiz</p>
        <h1>Test your physics instincts.</h1>
        <p>
          Ten questions, instant feedback, and compact reasoning cards with the physical laws behind each answer.
        </p>
      </section>
      <QuizClient questions={getActiveQuizQuestions()} />
    </main>
  );
}
