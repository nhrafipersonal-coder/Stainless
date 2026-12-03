import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CODE_DIFF_SAMPLES,
  HEALTH_QUIZ_QUESTIONS,
} from '../data/studioData';
import { ProjectStage, ServiceId } from '../types';
import { evaluateAppHealthQuiz } from '../utils/estimator';

interface RescueLabPageProps {
  onStartOrder: (services: ServiceId[], stage: ProjectStage) => void;
}

export function RescueLabPage({ onStartOrder }: RescueLabPageProps) {
  const [activeDiffId, setActiveDiffId] = useState(CODE_DIFF_SAMPLES[0].id);
  const [diffViewMode, setDiffViewMode] = useState<'split' | 'messy' | 'clean'>(
    'split'
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeDiff =
    CODE_DIFF_SAMPLES.find((sample) => sample.id === activeDiffId) ||
    CODE_DIFF_SAMPLES[0];

  const answeredCount = Object.keys(quizAnswers).length;
  const allAnswered = answeredCount === HEALTH_QUIZ_QUESTIONS.length;

  const quizResult = useMemo(() => {
    if (!allAnswered) return null;
    return evaluateAppHealthQuiz(
      HEALTH_QUIZ_QUESTIONS.map((q) => ({
        questionId: q.id,
        selectedRiskPoints: quizAnswers[q.id] ?? 0,
      }))
    );
  }, [allAnswered, quizAnswers]);

  return (
    <div className="mx-auto max-w-[1200px] space-y-16 px-4 pt-10 pb-24 sm:px-6">
      {/* Header */}
      <section className="max-w-2xl">
        <p className="inline-block border-2 border-[#0B0B0F] bg-[#90E8FF] px-3 py-1 text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
          Vibe-Code Rescue Lab
        </p>
        <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight text-balance text-[#0B0B0F]">
          Keep Your UI. Fix the Broken Code Behind It.
        </h1>
        <p className="mt-3 text-base font-medium text-[#3F3F46]">
          AI Studio, Lovable, Cursor &amp; Bolt build fast demos—often with
          leaked keys and slow SQL. Compare messy vs. STAINLESS fixes below.
        </p>
      </section>

      {/* Interactive Code Diff Viewer */}
      <section className="gumroad-card rounded-2xl p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B0B0F] pb-5 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B0B0F]">
              <Code2 className="h-4 w-4" />
              <span>Code Diff Inspector</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B0B0F]">
              Before vs. STAINLESS Refactor
            </h2>
          </div>

          <div
            role="group"
            aria-label="Code diff view layout"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-1"
          >
            {(
              [
                { id: 'split', label: 'Side-by-Side' },
                { id: 'messy', label: 'Before' },
                { id: 'clean', label: 'After' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setDiffViewMode(mode.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors ${
                  diffViewMode === mode.id
                    ? 'bg-[#FFC900] text-[#0B0B0F] border border-[#0B0B0F]'
                    : 'text-[#3F3F46] hover:text-[#0B0B0F]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pattern Selector Tabs */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {CODE_DIFF_SAMPLES.map((sample) => {
            const active = sample.id === activeDiff.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => setActiveDiffId(sample.id)}
                className={`rounded-xl border-2 border-[#0B0B0F] p-4 text-left transition-colors ${
                  active
                    ? 'bg-[#FFC900] shadow-[3px_3px_0px_#0B0B0F]'
                    : 'bg-[#F4F4F0] hover:bg-[#90E8FF]'
                }`}
              >
                <div className="font-mono text-[11px] font-extrabold text-[#991B1B]">
                  {sample.vulnerabilityTag}
                </div>
                <div className="mt-1 font-display text-sm font-extrabold text-[#0B0B0F]">
                  {sample.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Risk & Fix Context */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#FFE4E6] p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#991B1B]">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Why It Breaks</span>
            </div>
            <p className="mt-1 text-xs font-bold text-[#0B0B0F]">
              {activeDiff.riskSummary}
            </p>
          </div>
          <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#065F46]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>STAINLESS Fix ({activeDiff.impactMetric})</span>
            </div>
            <p className="mt-1 text-xs font-bold text-[#0B0B0F]">
              {activeDiff.fixSummary}
            </p>
          </div>
        </div>

        {/* Code Panels */}
        <div
          className={`mt-5 grid gap-4 ${
            diffViewMode === 'split' ? 'lg:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {diffViewMode !== 'clean' ? (
            <div className="min-w-0 overflow-hidden rounded-xl border-2 border-[#0B0B0F] bg-[#FFF5F5]">
              <div className="flex items-center justify-between border-b-2 border-[#0B0B0F] bg-[#FF5D5D] px-4 py-2.5 text-xs font-extrabold text-[#0B0B0F]">
                <span className="inline-flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  Before — Unsafe
                </span>
                <span className="font-mono text-[11px]">High Risk</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#0B0B0F]">
                <code>{activeDiff.messyCode}</code>
              </pre>
            </div>
          ) : null}

          {diffViewMode !== 'messy' ? (
            <div className="min-w-0 overflow-hidden rounded-xl border-2 border-[#0B0B0F] bg-[#F0FDF4]">
              <div className="flex items-center justify-between border-b-2 border-[#0B0B0F] bg-[#34D399] px-4 py-2.5 text-xs font-extrabold text-[#0B0B0F]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  After — Production
                </span>
                <span className="font-mono text-[11px]">Verified</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#0B0B0F]">
                <code>{activeDiff.cleanCode}</code>
              </pre>
            </div>
          ) : null}
        </div>
      </section>

      {/* Interactive App Health Self-Check Quiz */}
      <section className="gumroad-card rounded-2xl p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#0B0B0F] pb-5">
          <div>
            <p className="inline-block border border-[#0B0B0F] bg-[#FF90E8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B0B0F] uppercase">
              2-Min Check
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0B0B0F]">
              App Health Score
            </h2>
            <p className="mt-1 text-sm font-medium text-[#3F3F46]">
              Answer 5 quick questions for an instant stability score &amp; fix
              plan.
            </p>
          </div>
          <div className="rounded-lg border-2 border-[#0B0B0F] bg-[#FFC900] px-3 py-1 font-mono text-xs font-extrabold tabular-nums text-[#0B0B0F]">
            {answeredCount} / {HEALTH_QUIZ_QUESTIONS.length}
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {HEALTH_QUIZ_QUESTIONS.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-4 sm:p-5"
            >
              <div className="font-display text-base font-extrabold text-[#0B0B0F]">
                0{idx + 1}. {q.prompt}
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {q.options.map((option) => {
                  const selected = quizAnswers[q.id] === option.riskPoints;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() =>
                        setQuizAnswers((prev) => ({
                          ...prev,
                          [q.id]: option.riskPoints,
                        }))
                      }
                      className={`rounded-xl border-2 border-[#0B0B0F] p-3.5 text-left text-xs font-bold leading-snug transition-colors ${
                        selected
                          ? 'bg-[#FFC900] text-[#0B0B0F] shadow-[3px_3px_0px_#0B0B0F]'
                          : 'bg-white text-[#3F3F46] hover:bg-[#90E8FF] hover:text-[#0B0B0F]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {quizResult ? (
          <div className="mt-6 rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] p-6 shadow-[4px_4px_0px_#0B0B0F]">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`border border-[#0B0B0F] px-2.5 py-0.5 text-xs font-extrabold text-[#0B0B0F] ${
                      quizResult.healthPercent < 48
                        ? 'bg-[#FF5D5D]'
                        : quizResult.healthPercent < 78
                        ? 'bg-[#FFC900]'
                        : 'bg-[#34D399]'
                    }`}
                  >
                    {quizResult.tierLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold tabular-nums text-[#0B0B0F]">
                    Score: {quizResult.healthPercent}%
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-bold text-[#0B0B0F]">
                  {quizResult.summary}
                </p>
              </div>

              <button
                type="button"
                data-cursor="cta"
                onClick={() =>
                  onStartOrder(quizResult.recommendedServices, 'vibe-fix')
                }
                className="gumroad-btn-pink inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold whitespace-nowrap shrink-0"
              >
                <span>Order Rescue Plan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-4 text-xs font-bold text-[#3F3F46]">
            Pick 1 option per question above to calculate your score.
          </div>
        )}
      </section>
    </div>
  );
}
