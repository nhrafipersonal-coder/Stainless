import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { ProjectStage, ServiceId } from '../types';
import { SERVICE_OFFERINGS } from '../utils/estimator';

interface ServicesPageProps {
  onStartOrder: (services: ServiceId[], stage: ProjectStage) => void;
}

const TECHNICAL_SPECS: Record<
  ServiceId,
  {
    architectureTitle: string;
    standards: string[];
    checklist: string[];
  }
> = {
  'vibe-rescue': {
    architectureTitle: 'Rescue & Refactor',
    standards: [
      'Clean modular TypeScript structure',
      'Secrets moved to backend env guards',
      'Zero broken state loops or dead routes',
    ],
    checklist: [
      '0 exposed API keys in browser',
      'All broken flows stabilized',
      'Passing build + typecheck',
    ],
  },
  'fullstack-web': {
    architectureTitle: 'Web & SaaS Stack',
    standards: [
      'Next.js, React, Node.js, or .NET',
      'Typed Zod validation on every route',
      'Fast accessible responsive UI',
    ],
    checklist: [
      'Sub-100ms indexed queries',
      'Payments, webhooks & PDF/CSV exports',
      'Clean Git repo & docs',
    ],
  },
  'android-app': {
    architectureTitle: 'Android Architecture',
    standards: [
      'Kotlin + Compose, Flutter, or RN',
      'Room / SQLite offline auto-sync',
      'Encrypted Keystore credential vault',
    ],
    checklist: [
      'Play Store signed AAB ready',
      'Push notifications via FCM',
      '99.9%+ crash-free stability',
    ],
  },
  'database-security': {
    architectureTitle: 'DB & OWASP Security',
    standards: [
      'PostgreSQL, SQL Server & Firestore',
      'Indexed queries, zero N+1 bottlenecks',
      'OWASP Top 10 & IDOR protection',
    ],
    checklist: [
      'Row-level tenant isolation',
      'Parameterized SQL queries only',
      'Full admin audit trail',
    ],
  },
  'cloud-devops': {
    architectureTitle: 'Cloud & CI/CD',
    standards: [
      'AWS, GCP, Azure, DigitalOcean & VPS',
      'Docker containers & Nginx SSL',
      'Automated GitHub Actions deploys',
    ],
    checklist: [
      'Locked firewall & SSH keys only',
      'Encrypted hourly DB backups',
      'Zero-downtime deploy pipeline',
    ],
  },
  'maintenance-sla': {
    architectureTitle: 'Long-Term Care',
    standards: [
      'Monthly security & package updates',
      'Weekly backup restore checks',
      '24h priority bug-fix response',
    ],
    checklist: [
      '24/7 uptime & SSL alerts',
      'Monthly speed tuning report',
      'Direct lead engineer support',
    ],
  },
};

export function ServicesPage({ onStartOrder }: ServicesPageProps) {
  const [selectedId, setSelectedId] = useState<ServiceId>('vibe-rescue');
  const activeService =
    SERVICE_OFFERINGS.find((s) => s.id === selectedId) || SERVICE_OFFERINGS[0];
  const specs = TECHNICAL_SPECS[activeService.id];

  return (
    <div className="mx-auto max-w-[1200px] space-y-12 px-4 pt-10 pb-24 sm:px-6">
      <section className="max-w-2xl">
        <p className="inline-block border-2 border-[#0B0B0F] bg-[#E2D9FF] px-3 py-1 text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
          Services &amp; Specs
        </p>
        <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight text-balance text-[#0B0B0F]">
          Web, Android, Security &amp; Cloud — Built Clean.
        </h1>
        <p className="mt-3 text-base font-medium text-[#3F3F46]">
          Click any service below to inspect exact deliverables, timeline, and
          pricing.
        </p>
      </section>

      {/* Interactive Capability Explorer */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-2.5 lg:col-span-4">
          {SERVICE_OFFERINGS.map((service) => {
            const active = service.id === selectedId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedId(service.id)}
                className={`w-full rounded-xl border-2 border-[#0B0B0F] p-4 text-left transition-colors ${
                  active
                    ? 'bg-[#FFC900] shadow-[4px_4px_0px_#0B0B0F]'
                    : 'bg-white hover:bg-[#90E8FF]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="font-mono text-[#0B0B0F]">
                    {service.indexLabel}
                  </span>
                  <span className="font-mono tabular-nums text-[#3F3F46]">
                    {service.timeline}
                  </span>
                </div>
                <div className="mt-1 font-display text-sm font-extrabold text-[#0B0B0F]">
                  {service.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="gumroad-card min-w-0 rounded-2xl p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-[#0B0B0F] pb-5">
            <div>
              <span className="font-mono text-xs font-extrabold text-[#3F3F46]">
                {activeService.indexLabel} · {activeService.timeline}
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B0B0F]">
                {activeService.title}
              </h2>
            </div>
            <div className="rounded-lg border-2 border-[#0B0B0F] bg-[#FFC900] px-3 py-1 font-mono text-base font-extrabold tabular-nums text-[#0B0B0F]">
              ${activeService.baseMinUsd.toLocaleString()}–$
              {activeService.baseMaxUsd.toLocaleString()}
            </div>
          </div>

          <p className="mt-4 text-sm font-bold text-[#3F3F46]">
            {activeService.summary}
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#90E8FF] p-5">
              <h3 className="font-display text-sm font-extrabold text-[#0B0B0F]">
                {specs.architectureTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {specs.standards.map((std) => (
                  <li
                    key={std}
                    className="flex items-start gap-2 text-xs font-bold text-[#0B0B0F]"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B0B0F]" />
                    <span>{std}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] p-5">
              <h3 className="font-display text-sm font-extrabold text-[#0B0B0F]">
                Included on Handover
              </h3>
              <ul className="mt-3 space-y-2.5">
                {specs.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-bold text-[#0B0B0F]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#065F46]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#0B0B0F]/15 pt-5">
            <span className="font-mono text-xs font-bold text-[#3F3F46]">
              Stack: {activeService.stack.join(' · ')}
            </span>

            <button
              type="button"
              data-cursor="cta"
              onClick={() =>
                onStartOrder(
                  [activeService.id],
                  activeService.id === 'vibe-rescue' ? 'vibe-fix' : 'scratch'
                )
              }
              className="gumroad-btn-pink inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold whitespace-nowrap shrink-0"
            >
              <span>Order {activeService.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
