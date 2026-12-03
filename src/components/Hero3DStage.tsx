import { AlertTriangle, ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

interface PipelineStage {
  id: 'messy' | 'audit' | 'stainless';
  step: string;
  label: string;
  headline: string;
  badgeText: string;
  cardBg: string;
  tone: 'crimson' | 'yellow' | 'mint';
  checks: string[];
  codeSnippet: string;
  metrics: { label: string; value: string }[];
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'messy',
    step: '01',
    label: 'Messy Code',
    headline: 'Broken AI Prototype',
    badgeText: '11 Risks Found',
    cardBg: 'bg-[#FFE4E6]',
    tone: 'crimson',
    checks: [
      'API keys leaked in browser',
      'Raw SQL open to hacks',
      '1,800-line spaghetti files',
    ],
    codeSnippet: `const key = import.meta.env.VITE_SECRET;\ndb.query("SELECT * FROM users WHERE id=" + id);`,
    metrics: [
      { label: 'API Speed', value: '2,840 ms' },
      { label: 'Security', value: '11 Leaks' },
    ],
  },
  {
    id: 'audit',
    step: '02',
    label: 'Audit & Fix',
    headline: 'Reverse Engineered',
    badgeText: 'Blueprint Ready',
    cardBg: 'bg-[#FEF3C7]',
    tone: 'yellow',
    checks: [
      'All 28 routes mapped',
      'Database indexes added',
      'Secrets moved to backend',
    ],
    codeSnippet: `const Input = z.object({ orgId: z.string().uuid() });\n// Server-only auth + typed validation`,
    metrics: [
      { label: 'Routes Fixed', value: '28 / 28' },
      { label: 'DB Indexes', value: '9 Added' },
    ],
  },
  {
    id: 'stainless',
    step: '03',
    label: 'STAINLESS',
    headline: 'Spotless Production',
    badgeText: 'Clean Verified',
    cardBg: 'bg-[#D1FAE5]',
    tone: 'mint',
    checks: [
      'Zero security leaks',
      'Docker CI/CD + backups',
      'Fast Web & Android ready',
    ],
    codeSnippet: `const rows = await repo.findOwned(orgId, user.id);\nreturn res.json({ verified: true, rows });`,
    metrics: [
      { label: 'API Speed', value: '45 ms' },
      { label: 'Uptime', value: '99.98%' },
    ],
  },
];

export function Hero3DStage() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [tilt, setTilt] = useState({ rx: 2, ry: -3 });

  const activeStage = PIPELINE_STAGES[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 2, ry: -3 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="gumroad-card relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#90E8FF] p-4 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b-2 border-[#0B0B0F] pb-4 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B0B0F]">
          <Layers className="h-4 w-4 shrink-0" />
          <span>How It Works</span>
        </div>

        <div
          role="tablist"
          aria-label="Engineering stages"
          className="flex max-w-full flex-wrap items-center gap-1 rounded-xl border-2 border-[#0B0B0F] bg-white p-1"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={stage.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors sm:text-xs ${
                  selected
                    ? 'bg-[#0B0B0F] text-white'
                    : 'text-[#3F3F46] hover:bg-[#F4F4F0] hover:text-[#0B0B0F]'
                }`}
              >
                {stage.step}. {stage.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Layered Perspective Card */}
      <div className="relative my-5 flex min-w-0 items-center justify-center py-1">
        <div
          style={{
            transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(
              2
            )}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          }}
          className="relative w-full min-w-0 transition-transform duration-200 ease-out"
        >
          <div
            className={`relative rounded-xl border-2 border-[#0B0B0F] p-5 shadow-[5px_5px_0px_#0B0B0F] ${activeStage.cardBg}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#3F3F46]">
                Step {activeStage.step} / 03
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border-2 border-[#0B0B0F] px-2.5 py-0.5 text-xs font-extrabold ${
                  activeStage.tone === 'crimson'
                    ? 'bg-[#FF5D5D] text-white'
                    : activeStage.tone === 'yellow'
                    ? 'bg-[#FFC900] text-[#0B0B0F]'
                    : 'bg-[#23A094] text-white'
                }`}
              >
                {activeStage.tone === 'crimson' ? (
                  <AlertTriangle className="h-3.5 w-3.5" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5" />
                )}
                {activeStage.badgeText}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#0B0B0F]">
              {activeStage.headline}
            </h3>

            <pre className="mt-3 overflow-x-auto rounded-lg border-2 border-[#0B0B0F] bg-white p-3 font-mono text-xs leading-relaxed text-[#0B0B0F]">
              <code>{activeStage.codeSnippet}</code>
            </pre>

            <ul className="mt-4 space-y-1.5">
              {activeStage.checks.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-semibold text-[#0B0B0F]"
                >
                  {activeStage.tone === 'crimson' ? (
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t-2 border-[#0B0B0F] pt-3">
              {activeStage.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-[11px] font-bold text-[#3F3F46]">
                    {metric.label}
                  </div>
                  <div className="font-mono text-base font-extrabold tabular-nums text-[#0B0B0F]">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-[#0B0B0F] pt-3 text-xs font-bold text-[#0B0B0F]">
        <span>Web · Android · DB · Cloud</span>
        <button
          type="button"
          onClick={() =>
            setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length)
          }
          className="inline-flex items-center gap-1 rounded-lg border-2 border-[#0B0B0F] bg-white px-3 py-1.5 font-extrabold transition-colors hover:bg-[#FFC900]"
        >
          <span>Next Step</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
