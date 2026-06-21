"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";

export function QuizClient({ questions }: { questions: QuizQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);
  const current = questions[index];

  function choose(choiceIndex: number) {
    if (selected !== null) return;
    setSelected(choiceIndex);
    if (choiceIndex === current.correctIndex) setScore((value) => value + 1);
  }

  function next() {
    if (index === questions.length - 1) {
      setComplete(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }

  if (complete) {
    const title = score >= 8 ? "Field Theorist" : score >= 5 ? "Lab-Ready Thinker" : "Curious Apprentice";
    return (
      <section className="quiz-card quiz-summary" aria-live="polite">
        <p className="kicker">Final score</p>
        <h2>{score} / {questions.length} Correct</h2>
        <p>{title}</p>
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setSelected(null);
            setScore(0);
            setComplete(false);
          }}
        >
          Restart quiz
        </button>
      </section>
    );
  }

  return (
    <section className="quiz-card" aria-live="polite">
      <div className="meta-row">
        <span>Question {index + 1} of {questions.length}</span>
        <span>Week {current.week_id}</span>
      </div>
      <h2>{current.prompt}</h2>
      <div className="quiz-options">
        {current.choices.map((choice, choiceIndex) => {
          const state =
            selected === null
              ? ""
              : choiceIndex === current.correctIndex
                ? "correct"
                : choiceIndex === selected
                  ? "wrong"
                  : "muted";

          return (
            <button
              className={state ? `quiz-option ${state}` : "quiz-option"}
              key={choice}
              type="button"
              disabled={selected !== null}
              onClick={() => choose(choiceIndex)}
            >
              {choice}
            </button>
          );
        })}
      </div>
      {selected !== null ? (
        <div className="explanation-card">
          <p className="kicker">Reasoning</p>
          <p>{current.explanation}</p>
          <button type="button" onClick={next}>
            {index === questions.length - 1 ? "Show score" : "Next question"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
