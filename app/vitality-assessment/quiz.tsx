"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  domainLabels,
  matchSystem,
  questions,
  routineAdvice,
  scoreLevel,
  type Domain
} from "@/data/assessment";

type Answers = Record<string, number>;

export function AssessmentQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);

  const total = questions.length;
  const current = questions[step];
  const progress = Math.round((step / total) * 100);

  function answer(index: number) {
    const next = { ...answers, [current.id]: index };
    setAnswers(next);
    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  }

  function back() {
    if (done) {
      setDone(false);
      return;
    }
    if (step > 0) setStep(step - 1);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setDone(false);
  }

  const results = useMemo(() => {
    if (!done) return null;

    const domainScores = new Map<Domain, { sum: number; count: number }>();
    for (const q of questions) {
      if (q.domain === "goal") continue;
      const picked = answers[q.id];
      if (picked === undefined) continue;
      const value = q.options[picked].score;
      const entry = domainScores.get(q.domain) ?? { sum: 0, count: 0 };
      entry.sum += value;
      entry.count += 1;
      domainScores.set(q.domain, entry);
    }

    const domains = [...domainScores.entries()].map(
      ([domain, { sum, count }]) => ({
        domain,
        score: Math.round((sum / (count * 4)) * 100)
      })
    );

    const overall = Math.round(
      domains.reduce((acc, d) => acc + d.score, 0) / domains.length
    );

    const sorted = [...domains].sort((a, b) => a.score - b.score);
    const weakest = sorted.slice(0, 2);
    const goalIndex = answers["goal"] ?? 4;

    return {
      domains,
      overall,
      level: scoreLevel(overall),
      weakest,
      system: matchSystem(goalIndex, weakest[0].domain)
    };
  }, [done, answers]);

  if (results) {
    return (
      <div className="quiz-panel" aria-live="polite">
        <div className="quiz-score">
          <p className="eyebrow">Your Vitality Score</p>
          <p className="quiz-score-number">
            {results.overall}
            <span>/100</span>
          </p>
          <p className="quiz-score-level mono">{results.level.name}</p>
          <p className="copy">{results.level.note}</p>
        </div>

        <div className="quiz-domains">
          {results.domains.map(({ domain, score }) => (
            <div className="quiz-domain" key={domain}>
              <div className="quiz-domain-head">
                <span>{domainLabels[domain]}</span>
                <span className="mono">{score}</span>
              </div>
              <div className="quiz-bar">
                <span
                  className="quiz-bar-fill"
                  style={{ width: `${Math.max(score, 4)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="quiz-recos">
          <article className="quiz-reco quiz-reco-system">
            <p className="eyebrow">
              {results.system.available ? "Available now" : "Coming soon"}
            </p>
            <h3>{results.system.title}</h3>
            <p className="copy">{results.system.copy}</p>
            <Link className="btn btn-primary" href={results.system.href}>
              {results.system.cta}
            </Link>
          </article>

          {results.weakest.map(({ domain }) => (
            <article className="quiz-reco" key={domain}>
              <p className="eyebrow">Priority · {domainLabels[domain]}</p>
              <h3>{routineAdvice[domain].title}</h3>
              <p className="copy">{routineAdvice[domain].tip}</p>
            </article>
          ))}
        </div>

        <div className="quiz-footer">
          <button className="btn btn-secondary" onClick={restart} type="button">
            Retake the test
          </button>
          <p className="copy quiz-disclaimer">
            Educational profile modelled on validated wellbeing instruments. It
            is not medical advice and does not diagnose health conditions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-panel">
      <div className="quiz-progress" role="progressbar" aria-valuenow={progress}>
        <span className="quiz-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="mono quiz-counter">
        {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <h2 className="quiz-question" key={current.id}>
        {current.prompt}
      </h2>
      {current.hint ? <p className="copy quiz-hint">{current.hint}</p> : null}
      <div className="quiz-options" key={`${current.id}-options`}>
        {current.options.map((option, index) => (
          <button
            className={`quiz-option ${answers[current.id] === index ? "selected" : ""}`}
            key={option.label}
            onClick={() => answer(index)}
            type="button"
            style={{ "--option-index": index } as React.CSSProperties}
          >
            <span className="mono">{String.fromCharCode(65 + index)}</span>
            {option.label}
          </button>
        ))}
      </div>
      {step > 0 ? (
        <button className="quiz-back" onClick={back} type="button">
          ← Back
        </button>
      ) : null}
    </div>
  );
}
