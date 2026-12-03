import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TiltCard } from '../components/TiltCard';
import { CASE_STUDIES } from '../data/studioData';
import { CaseStudy, ProjectStage, ServiceId } from '../types';

interface PortfolioPageProps {
  onStartOrder: (services: ServiceId[], stage: ProjectStage) => void;
}

const CATEGORIES: (
  | 'All'
  | 'Vibe-Code Rescue'
  | 'Web & SaaS'
  | 'Android Apps'
  | 'Cloud & Security'
)[] = ['All', 'Vibe-Code Rescue', 'Web & SaaS', 'Android Apps', 'Cloud & Security'];

export function PortfolioPage({ onStartOrder }: PortfolioPageProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStudy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStudy]);

  const filteredStudies =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === filter);

  const mapStudyToServices = (study: CaseStudy): [ServiceId[], ProjectStage] => {
    if (study.category === 'Vibe-Code Rescue') {
      return [['vibe-rescue', 'database-security'], 'vibe-fix'];
    }
    if (study.category === 'Android Apps') {
      return [['android-app', 'cloud-devops'], 'scratch'];
    }
    if (study.category === 'Cloud & Security') {
      return [['cloud-devops', 'database-security'], 'scale-existing'];
    }
    return [['fullstack-web', 'database-security'], 'scratch'];
  };

  return (
    <div className="mx-auto max-w-[1200px] space-y-12 px-4 pt-10 pb-24 sm:px-6">
      <section className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <p className="inline-block border-2 border-[#0B0B0F] bg-[#FFC900] px-3 py-1 text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            Case Studies
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight text-balance text-[#0B0B0F]">
            Real Rescues, Web Portals &amp; Android Launches.
          </h1>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter case studies by engineering category"
          className="flex flex-wrap items-center gap-1 rounded-xl border-2 border-[#0B0B0F] bg-white p-1.5 shadow-[3px_3px_0px_#0B0B0F] lg:flex-nowrap lg:shrink-0"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#FFC900] text-[#0B0B0F] border border-[#0B0B0F]'
                    : 'text-[#3F3F46] hover:bg-[#F4F4F0] hover:text-[#0B0B0F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="grid gap-6 md:grid-cols-2">
        {filteredStudies.map((study) => {
          const hasImage = Boolean(study.imageUrl) && !failedImages[study.id];
          return (
            <TiltCard key={study.id} cursorLabel="VIEW" className="overflow-hidden">
              <div className="flex h-full flex-col">
                <div className="relative h-52 w-full border-b-2 border-[#0B0B0F] bg-[#F4F4F0]">
                  {hasImage ? (
                    <img
                      src={study.imageUrl}
                      alt={study.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [study.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#90E8FF] p-6 text-center">
                      <span className="font-mono text-xs font-bold text-[#0B0B0F]">
                        {study.stack.join(' · ')}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#3F3F46]">
                      <span className="border border-[#0B0B0F] bg-[#90E8FF] px-2 py-0.5 text-[#0B0B0F]">
                        {study.category}
                      </span>
                      <span>{study.clientType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{study.duration}</span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-extrabold text-[#0B0B0F]">
                      {study.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-[#3F3F46]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0B0B0F]/15 pt-4">
                    <span className="font-mono text-xs font-extrabold text-[#065F46]">
                      {study.headlineMetric}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      className="gumroad-btn-white inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0"
                    >
                      <span>View Specs</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </section>

      {/* Case Study Deep-Dive Modal */}
      {activeStudy ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={() => setActiveStudy(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B0B0F]/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#0B0B0F] bg-white p-6 shadow-[8px_8px_0px_#0B0B0F] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#0B0B0F] pb-4">
              <div>
                <div className="text-xs font-extrabold text-[#3F3F46]">
                  {activeStudy.category} · {activeStudy.clientType} ·{' '}
                  {activeStudy.duration}
                </div>
                <h2
                  id="case-study-modal-title"
                  className="mt-1 font-display text-2xl font-extrabold text-[#0B0B0F]"
                >
                  {activeStudy.title}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close case study details"
                onClick={() => setActiveStudy(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] text-[#0B0B0F] hover:bg-[#FFC900]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#FFE4E6] p-4">
                <h3 className="text-xs font-extrabold tracking-wider text-[#991B1B] uppercase">
                  Problem
                </h3>
                <p className="mt-1 text-sm font-bold text-[#0B0B0F]">
                  {activeStudy.problem}
                </p>
              </div>

              <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#90E8FF] p-4">
                <h3 className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
                  Fix &amp; Build
                </h3>
                <p className="mt-1 text-sm font-bold text-[#0B0B0F]">
                  {activeStudy.strategy}
                </p>
              </div>

              <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] p-4">
                <h3 className="text-xs font-extrabold tracking-wider text-[#065F46] uppercase">
                  Results
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {activeStudy.outcome.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-bold text-[#0B0B0F]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="font-mono text-xs font-bold text-[#3F3F46]">
                Stack: {activeStudy.stack.join(' · ')}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t-2 border-[#0B0B0F] pt-5">
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="gumroad-btn-white rounded-xl px-4 py-2.5 text-xs font-extrabold"
              >
                Close
              </button>
              <button
                type="button"
                data-cursor="cta"
                onClick={() => {
                  const [services, stage] = mapStudyToServices(activeStudy);
                  setActiveStudy(null);
                  onStartOrder(services, stage);
                }}
                className="gumroad-btn-pink rounded-xl px-5 py-2.5 text-xs font-extrabold whitespace-nowrap shrink-0"
              >
                Order Similar Build
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
