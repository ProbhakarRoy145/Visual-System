"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/lib/lessons";

type QuizPanelProps = {
  questions: QuizQuestion[];
};

export function QuizPanel({ questions }: QuizPanelProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (total, question) =>
      answers[question.id] === question.correctIndex ? total + 1 : total,
    0,
  );

  function selectAnswer(questionId: string, optionIndex: number) {
    if (submitted) return;
    setAnswers((current) => ({ ...current, [questionId]: optionIndex }));
  }

  return (
    <section className="quiz-panel" aria-label="Lesson quiz">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Check your understanding</span>
          <h2>Quiz</h2>
        </div>
        {submitted && (
          <div className="status-pill">
            {score}/{questions.length} correct
          </div>
        )}
      </div>

      <div className="quiz-question-list">
        {questions.map((question, index) => {
          const selected = answers[question.id];
          return (
            <div className="quiz-question" key={question.id}>
              <p>
                <strong>{index + 1}.</strong> {question.prompt}
              </p>
              <div className="quiz-options">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const isCorrect = optionIndex === question.correctIndex;
                  const showResult = submitted && (isSelected || isCorrect);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => selectAnswer(question.id, optionIndex)}
                      className={[
                        "quiz-option",
                        isSelected ? "selected" : "",
                        showResult && isCorrect ? "correct" : "",
                        showResult && isSelected && !isCorrect ? "incorrect" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      disabled={submitted}
                    >
                      {submitted && isCorrect && <CheckCircle2 size={15} />}
                      {submitted && isSelected && !isCorrect && <XCircle size={15} />}
                      {option}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="quiz-explanation">{question.explanation}</p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          className="quiz-submit"
          type="button"
          disabled={answeredCount < questions.length}
          onClick={() => setSubmitted(true)}
        >
          Check answers ({answeredCount}/{questions.length})
        </button>
      ) : (
        <button
          className="quiz-submit quiet-button"
          type="button"
          onClick={() => {
            setAnswers({});
            setSubmitted(false);
          }}
        >
          Retake quiz
        </button>
      )}
    </section>
  );
}
