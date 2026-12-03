import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Hero3DStage } from '../components/Hero3DStage';
import { OrderBuilder } from '../components/OrderBuilder';
import { ShowcaseSlideshow } from '../components/ShowcaseSlideshow';
import { TiltCard } from '../components/TiltCard';
import {
  ENGINEERING_PROCESS,
  FAQ_ITEMS,
  SERVICE_TIERS,
} from '../data/studioData';
import {
  PageRoute,
  ProjectOrderRecord,
  ProjectStage,
  ServiceId,
} from '../types';
import { SERVICE_OFFERINGS } from '../utils/estimator';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOrderCreated: (order: ProjectOrderRecord) => void;
}

const CARD_TOP_ACCENTS = [
  'bg-[#FFC900]',
  'bg-[#90E8FF]',
  'bg-[#FF90E8]',
  'bg-[#D1FAE5]',
  'bg-[#E2D9FF]',
  'bg-[#FFE4E6]',
];

export function HomePage({ onNavigate, onOrderCreated }: HomePageProps) {
  const [selectedProcessIdx, setSelectedProcessIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [preselectedServices, setPreselectedServices] = useState<ServiceId[]>([
    'vibe-rescue',
  ]);
  const [preselectedStage, setPreselectedStage] =
    useState<ProjectStage>('vibe-fix');
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);

  const scrollToOrderSection = (
    services: ServiceId[],
    stage: ProjectStage = 'scratch'
  ) => {
    setPreselectedServices(services);
    setPreselectedStage(stage);
    setSelectionTimestamp(Date.now());
    const target = document.getElementById('home-order-portal');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOrderShowcase = (slideId: string) => {
    if (slideId.includes('android')) {
      scrollToOrderSection(['android-app', 'cloud-devops'], 'scratch');
    } else if (slideId.includes('enterprise')) {
      scrollToOrderSection(['fullstack-web', 'database-security'], 'scratch');
    } else if (slideId.includes('cloud')) {
      scrollToOrderSection(['cloud-devops', 'database-security'], 'scale-existing');
    } else {
      scrollToOrderSection(['vibe-rescue', 'database-security'], 'vibe-fix');
    }
  };

  const activeProcess = ENGINEERING_PROCESS[selectedProcessIdx];

  return (
    <div id="top" className="space-y-20 pb-24">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-[1200px] px-4 pt-8 sm:px-6 lg:pt-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <p className="inline-block self-start border-2 border-[#0B0B0F] bg-[#FFC900] px-3 py-1 text-xs font-extrabold tracking-wide text-[#0B0B0F] uppercase">
              From Messy Code to Spotless Production
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4.3vw,3.7rem)] font-extrabold leading-[1.06] tracking-tight text-balance text-[#0B0B0F]">
              Fix Messy AI Code. Ship Clean Web &amp; Android Apps.
            </h1>
            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-[#3F3F46]">
              Vibe-code rescue, full-stack web, Play Store Android, security
              hardening, cloud DevOps &amp; SLA care. Built direct by senior
              engineers.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                data-cursor="cta"
                onClick={() =>
                  scrollToOrderSection(['vibe-rescue'], 'vibe-fix')
                }
                className="gumroad-btn-pink inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold whitespace-nowrap shrink-0"
              >
                <span>Order a Project</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rescue')}
                className="gumroad-btn-white inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold whitespace-nowrap shrink-0"
              >
                <span>Rescue Lab</span>
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-[#0B0B0F]/15 pt-4 text-xs font-bold text-[#3F3F46]">
              <span className="inline-flex items-center gap-1.5 text-[#065F46]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#059669]" />
                Zero-Bug Handover
              </span>
              <span aria-hidden="true">·</span>
              <span>100% Code Ownership</span>
              <span aria-hidden="true">·</span>
              <span>Direct Engineer Access</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <Hero3DStage />
          </div>
        </div>

        {/* 2. TRUST & ORIGIN BAR */}
        <div className="mt-10 rounded-2xl border-2 border-[#0B0B0F] bg-[#FFC900] px-5 py-5 shadow-[4px_4px_0px_#0B0B0F] sm:px-7">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div>
              <div className="font-display text-base font-extrabold text-[#0B0B0F]">
                Proven on Upwork &amp; Fiverr — Now a Dedicated Engineering
                Studio
              </div>
              <p className="mt-0.5 text-xs font-medium text-[#0B0B0F]/80">
                Senior engineers who personally audit, fix, and ship your app.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-extrabold text-[#0B0B0F]">
              <span>Upwork &amp; Fiverr Tested</span>
              <span aria-hidden="true">·</span>
              <span>Web &amp; Android</span>
              <span aria-hidden="true">·</span>
              <span>OWASP Hardened</span>
              <span aria-hidden="true">·</span>
              <span>Cloud Managed</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SHOWCASE SLIDESHOW */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
              Before &amp; After Proof
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-balance text-[#0B0B0F] sm:text-4xl">
              Fragile Prototypes → Fast Production
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="gumroad-btn-white inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold whitespace-nowrap shrink-0"
          >
            <span>All Case Studies</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <ShowcaseSlideshow onOrderShowcase={handleOrderShowcase} />
      </section>

      {/* 4. COMPLETE SERVICES GRID */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 max-w-xl">
          <p className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            6 Core Services
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-balance text-[#0B0B0F] sm:text-4xl">
            Everything to Fix, Build &amp; Run Your App
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICE_OFFERINGS.map((service, idx) => {
            const topColor = CARD_TOP_ACCENTS[idx % CARD_TOP_ACCENTS.length];
            return (
              <TiltCard
                key={service.id}
                cursorLabel="ORDER"
                className="overflow-hidden lg:col-span-3"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div
                      className={`flex items-center justify-between gap-4 border-b-2 border-[#0B0B0F] px-5 py-3 ${topColor}`}
                    >
                      <span className="font-mono text-xs font-extrabold text-[#0B0B0F]">
                        {service.indexLabel}. {service.shortTitle}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#0B0B0F] tabular-nums">
                        {service.timeline}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-display text-xl font-extrabold text-[#0B0B0F]">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-[#3F3F46]">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t-2 border-[#0B0B0F]/10 pt-4">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-[#0B0B0F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0B0B0F]/15 bg-[#F4F4F0] px-5 py-3.5">
                    <span className="font-mono text-[11px] font-bold text-[#3F3F46]">
                      {service.stack.join(' · ')}
                    </span>

                    <button
                      type="button"
                      data-cursor="cta"
                      onClick={() =>
                        scrollToOrderSection(
                          [service.id],
                          service.id === 'vibe-rescue' ? 'vibe-fix' : 'scratch'
                        )
                      }
                      className="gumroad-btn-pink rounded-lg px-3.5 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0"
                    >
                      Order This
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* 5. 5-STEP PROCESS */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="gumroad-card rounded-2xl p-6 sm:p-8">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
              How We Work
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-balance text-[#0B0B0F] sm:text-3xl">
              5 Steps to Spotless Production
            </h2>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {ENGINEERING_PROCESS.map((item, idx) => {
              const active = idx === selectedProcessIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedProcessIdx(idx)}
                  className={`rounded-xl border-2 border-[#0B0B0F] p-4 text-left transition-colors ${
                    active
                      ? 'bg-[#FFC900] shadow-[3px_3px_0px_#0B0B0F]'
                      : 'bg-[#F4F4F0] hover:bg-[#90E8FF]'
                  }`}
                >
                  <div className="font-mono text-xs font-extrabold text-[#0B0B0F]">
                    {item.step} · {item.duration}
                  </div>
                  <div className="mt-1 font-display text-sm font-extrabold text-[#0B0B0F]">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border-2 border-[#0B0B0F] bg-[#90E8FF] p-5 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-xs font-extrabold text-[#0B0B0F]">
                Step {activeProcess.step} · {activeProcess.duration}
              </div>
              <h3 className="mt-0.5 font-display text-lg font-extrabold text-[#0B0B0F]">
                {activeProcess.title}
              </h3>
              <p className="mt-1 max-w-2xl text-sm font-medium text-[#0B0B0F]">
                {activeProcess.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="gumroad-btn-white rounded-xl px-4 py-2.5 text-xs font-extrabold whitespace-nowrap shrink-0"
            >
              Tech Specs
            </button>
          </div>
        </div>
      </section>

      {/* 6. PRICING PACKAGES */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 max-w-xl">
          <p className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            Simple Pricing
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-balance text-[#0B0B0F] sm:text-4xl">
            Pick Your Package
          </h2>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {SERVICE_TIERS.map((tier) => (
            <TiltCard
              key={tier.id}
              cursorLabel="SELECT"
              className={`overflow-hidden ${
                tier.recommended ? 'bg-[#FFFDF5]' : 'bg-white'
              }`}
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div
                    className={`flex items-center justify-between gap-2 border-b-2 border-[#0B0B0F] px-6 py-3 ${
                      tier.recommended ? 'bg-[#FFC900]' : 'bg-[#F4F4F0]'
                    }`}
                  >
                    <span className="font-mono text-xs font-extrabold text-[#0B0B0F]">
                      {tier.turnaround}
                    </span>
                    {tier.recommended ? (
                      <span className="border border-[#0B0B0F] bg-[#FF90E8] px-2 py-0.5 text-[11px] font-extrabold text-[#0B0B0F]">
                        Most Popular
                      </span>
                    ) : null}
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-extrabold text-[#0B0B0F]">
                      {tier.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-[#52525B]">
                      {tier.audience}
                    </p>

                    <div className="mt-4 border-y-2 border-[#0B0B0F] py-3">
                      <div className="font-mono text-2xl font-extrabold tabular-nums text-[#0B0B0F]">
                        {tier.priceRange}
                      </div>
                    </div>

                    <p className="mt-4 text-sm font-medium text-[#3F3F46]">
                      {tier.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {tier.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-bold text-[#0B0B0F]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    data-cursor="cta"
                    onClick={() =>
                      scrollToOrderSection(
                        tier.defaultServices,
                        tier.defaultStage
                      )
                    }
                    className={`w-full rounded-xl px-4 py-3 text-sm font-extrabold whitespace-nowrap shrink-0 ${
                      tier.recommended ? 'gumroad-btn-pink' : 'gumroad-btn-white'
                    }`}
                  >
                    Select &amp; Order
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 7. ON-PAGE ORDER PORTAL */}
      <section
        id="home-order-portal"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-4 sm:px-6"
      >
        <div className="mb-7 max-w-xl">
          <p className="inline-block border-2 border-[#0B0B0F] bg-[#FF90E8] px-3 py-1 text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            Order Portal
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-balance text-[#0B0B0F] sm:text-4xl">
            Get Instant Quote &amp; Order Now
          </h2>
          <p className="mt-2 text-sm font-medium text-[#3F3F46]">
            Pick services below to see cost, timeline, and get your{' '}
            <span className="font-mono font-bold text-[#0B0B0F]">STN-2026</span>{' '}
            Order ID immediately.
          </p>
        </div>

        <OrderBuilder
          preselectedServices={preselectedServices}
          preselectedStage={preselectedStage}
          selectionTimestamp={selectionTimestamp}
          onOrderCreated={onOrderCreated}
        />
      </section>

      {/* 8. CONCISE FAQ */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-6 max-w-xl">
          <p className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            Quick Answers
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-balance text-[#0B0B0F] sm:text-3xl">
            FAQ
          </h2>
        </div>

        <div className="gumroad-card divide-y-2 divide-[#0B0B0F] overflow-hidden rounded-2xl">
          {FAQ_ITEMS.map((faq, idx) => {
            const expanded = openFaqIdx === idx;
            return (
              <div key={faq.question} className="bg-white px-6 py-4">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base font-extrabold text-[#0B0B0F]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0B0B0F] transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded ? (
                  <p className="mt-2.5 max-w-3xl text-sm font-medium text-[#3F3F46]">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
