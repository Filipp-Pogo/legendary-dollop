"use client";

import { FormEvent, useMemo, useState } from "react";
import { QuizAnswers, QuizFieldId, QuizQuestion } from "../types/pathway";
import styles from "../styles/pathway.module.css";

interface PathwayQuizProps {
  title: string;
  subtitle: string;
  submitLabel: string;
  validationMessage: string;
  questions: QuizQuestion[];
  onSubmit: (answers: QuizAnswers) => void;
}

type AnswerState = Partial<Record<QuizFieldId, string>>;

export function PathwayQuiz({ title, subtitle, submitLabel, validationMessage, questions, onSubmit }: PathwayQuizProps) {
  const [answers, setAnswers] = useState<AnswerState>({});
  const [touched, setTouched] = useState(false);

  const unanswered = useMemo(
    () => questions.filter((question) => !answers[question.id]).map((question) => question.id),
    [answers, questions],
  );

  const isComplete = unanswered.length === 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (!isComplete) return;
    onSubmit(answers as QuizAnswers);
  };

  return (
    <section className={styles.quizCard} aria-label={title}>
      <header className={styles.quizHeader}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>

      <form onSubmit={handleSubmit} className={styles.quizForm}>
        {questions.map((question, index) => (
          <fieldset
            key={question.id}
            className={`${styles.quizQuestion} ${touched && unanswered.includes(question.id) ? styles.quizQuestionMissing : ""}`}
          >
            <legend>
              <span className={styles.quizQuestionNumber}>{index + 1}</span>
              <span>{question.label}</span>
            </legend>
            <div className={styles.quizOptionGrid}>
              {question.options.map((option) => {
                const isActive = answers[question.id] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`${styles.quizOption} ${isActive ? styles.quizOptionActive : ""}`}
                    aria-pressed={isActive}
                    onClick={() => {
                      setAnswers((previous) => ({ ...previous, [question.id]: option.value }));
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        <div className={styles.quizActions}>
          <button
            type="submit"
            className={styles.primaryButton}
            disabled={!isComplete}
            aria-label={submitLabel}
          >
            {submitLabel}
          </button>
          {!isComplete && touched && <p className={styles.quizValidation}>{validationMessage}</p>}
        </div>
      </form>
    </section>
  );
}
