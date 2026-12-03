import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { ProjectStage, ServiceId } from '../types';

interface AboutPageProps {
  onStartOrder: (services: ServiceId[], stage: ProjectStage) => void;
}

const STUDIO_PRINCIPLES = [
  {
    color: 'bg-[#FFC900]',
    title: '01. Talk Direct to Engineers',
    body: 'Zero account managers. You talk straight to the developer building your app.',
  },
  {
    color: 'bg-[#90E8FF]',
    title: '02. Upwork & Fiverr Proven',
    body: 'Built on years of tight deadlines, public reviews, and clean client handovers.',
  },
  {
    color: 'bg-[#FF90E8]',
    title: '03. Zero Outsourcing',
    body: 'We never pass your code to random juniors. Every line passes strict TypeScript & OWASP checks.',
  },
  {
    color: 'bg-[#D1FAE5]',
    title: '04. 100% Ownership',
    body: 'Your Git repo, cloud servers, and database belong to you from day one.',
  },
];

export function AboutPage({ onStartOrder }: AboutPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="mx-auto max-w-[1200px] space-y-14 px-4 pt-10 pb-24 sm:px-6">
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
          <p className="inline-block self-start border-2 border-[#0B0B0F] bg-[#FFC900] px-3 py-1 text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            About STAINLESS
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight text-balance text-[#0B0B0F]">
            Upwork &amp; Fiverr Veterans. Now One Dedicated Studio.
          </h1>
          <p className="mt-4 text-base font-medium text-[#3F3F46]">
            Founders build demos fast with AI—then hit security leaks, bugs, and
            broken deploys. We turn those demos into spotless Web, Android, and
            Cloud products.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-cursor="cta"
              onClick={() => onStartOrder(['fullstack-web'], 'scratch')}
              className="gumroad-btn-pink inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="gumroad-card relative h-full min-h-[290px] overflow-hidden rounded-2xl">
            {!imgFailed ? (
              <img
                src="/src/assets/images/studio_engineering_desk_1796234066563.jpg"
                alt="Senior software architect reviewing modular system architecture diagrams"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-[#90E8FF] p-8 text-center">
                <span className="font-mono text-xs font-extrabold text-[#0B0B0F]">
                  STAINLESS Engineering Studio
                </span>
              </div>
            )}
            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#0B0B0F] bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B0B0F] shadow-[3px_3px_0px_#0B0B0F]">
              <span className="inline-flex items-center gap-1.5 text-[#065F46]">
                <ShieldCheck className="h-4 w-4 text-[#059669]" />
                Zero-Bug Handover
              </span>
              <span>Escrow or Direct Invoice</span>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="grid gap-5 md:grid-cols-2">
        {STUDIO_PRINCIPLES.map((item) => (
          <div
            key={item.title}
            className={`rounded-2xl border-2 border-[#0B0B0F] p-6 shadow-[4px_4px_0px_#0B0B0F] ${item.color}`}
          >
            <h2 className="font-display text-lg font-extrabold text-[#0B0B0F]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm font-bold text-[#0B0B0F]/85">
              {item.body}
            </p>
          </div>
        ))}
      </section>

      {/* Credibility Commitments */}
      <section className="gumroad-card rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0B0B0F]">
          Every Project Includes
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            'Upwork & Fiverr Battle-Tested Engineers',
            'OWASP Security & Key Leak Audit',
            'Full Git Repo & Cloud Ownership',
          ].map((guarantee) => (
            <div
              key={guarantee}
              className="flex items-start gap-2.5 rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-4 text-xs font-extrabold text-[#0B0B0F]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
              <span>{guarantee}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
