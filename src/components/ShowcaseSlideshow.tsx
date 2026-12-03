import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SHOWCASE_SLIDES } from '../data/studioData';

interface ShowcaseSlideshowProps {
  onOrderShowcase?: (category: string) => void;
}

export function ShowcaseSlideshow({ onOrderShowcase }: ShowcaseSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [comparisonMode, setComparisonMode] = useState<'after' | 'before'>(
    'after'
  );
  const [paused, setPaused] = useState(false);
  const [imageFailures, setImageFailures] = useState<Record<string, boolean>>({});
  const dragStartX = useRef<number | null>(null);

  const slideCount = SHOWCASE_SLIDES.length;
  const activeSlide = SHOWCASE_SLIDES[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      goNext();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, goNext]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const showBefore = comparisonMode === 'before';
  const metrics = showBefore ? activeSlide.beforeMetrics : activeSlide.afterMetrics;
  const bulletPoints = showBefore
    ? activeSlide.beforeSummary
    : activeSlide.afterSummary;

  const hasValidImage =
    Boolean(activeSlide.imageUrl) && !imageFailures[activeSlide.id];

  return (
    <section
      aria-label="Engineering Showcase & Before After Rescue Comparison"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="gumroad-card rounded-2xl p-5 sm:p-7 focus-visible:outline-2 focus-visible:outline-[#0B0B0F]"
    >
      {/* Top Controls Row */}
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B0B0F] pb-5 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <p className="text-xs font-extrabold tracking-wider text-[#23A094] uppercase">
            {activeSlide.category}
          </p>
          <h3 className="mt-1 font-display text-xl font-extrabold text-[#0B0B0F] sm:text-2xl">
            {activeSlide.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Before vs After Toggle */}
          <div
            role="group"
            aria-label="Before and After Comparison"
            className="flex flex-wrap items-center gap-1 rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-1"
          >
            <button
              type="button"
              onClick={() => setComparisonMode('before')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors ${
                showBefore
                  ? 'bg-[#FF5D5D] text-white'
                  : 'text-[#3F3F46] hover:text-[#0B0B0F]'
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setComparisonMode('after')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors ${
                !showBefore
                  ? 'bg-[#23A094] text-white'
                  : 'text-[#3F3F46] hover:text-[#0B0B0F]'
              }`}
            >
              After (STAINLESS)
            </button>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              onClick={() => setPaused((p) => !p)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0B0B0F] bg-white text-[#0B0B0F] hover:bg-[#FFC900]"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Previous showcase slide"
              onClick={goPrev}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0B0B0F] bg-white text-[#0B0B0F] hover:bg-[#FFC900]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next showcase slide"
              onClick={goNext}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0B0B0F] bg-white text-[#0B0B0F] hover:bg-[#FFC900]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Content */}
      <div
        data-cursor-label="DRAG"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="mt-6 grid items-stretch gap-7 lg:grid-cols-12"
      >
        <div className="min-w-0 lg:col-span-7">
          {hasValidImage ? (
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border-2 border-[#0B0B0F] bg-[#0B0B0F]">
              <img
                src={activeSlide.imageUrl}
                alt={activeSlide.imageAlt || activeSlide.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImageFailures((prev) => ({
                    ...prev,
                    [activeSlide.id]: true,
                  }))
                }
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-white">
                  {activeSlide.stackLine}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border border-[#0B0B0F] px-2.5 py-0.5 text-xs font-extrabold ${
                    showBefore
                      ? 'bg-[#FF5D5D] text-white'
                      : 'bg-[#34D399] text-[#0B0B0F]'
                  }`}
                >
                  {showBefore ? (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Before Rescue</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Verified Live</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[260px] flex-col justify-between rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#3F3F46]">
                  Before vs. After Code
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border-2 border-[#0B0B0F] px-2.5 py-0.5 text-xs font-extrabold ${
                    showBefore
                      ? 'bg-[#FF5D5D] text-white'
                      : 'bg-[#34D399] text-[#0B0B0F]'
                  }`}
                >
                  {showBefore ? 'Broken' : 'Clean Verified'}
                </span>
              </div>

              <div className="my-4 grid gap-3 sm:grid-cols-2">
                <div
                  className={`min-w-0 rounded-xl border-2 border-[#0B0B0F] p-3.5 transition-opacity ${
                    showBefore ? 'bg-[#FFE4E6] opacity-100' : 'bg-white opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#DC2626]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>Before</span>
                  </div>
                  <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#0B0B0F]">
                    <code>{`const key = VITE_SECRET;\ndb.query("SELECT * WHERE id=" + id);`}</code>
                  </pre>
                </div>

                <div
                  className={`min-w-0 rounded-xl border-2 border-[#0B0B0F] p-3.5 transition-opacity ${
                    !showBefore ? 'bg-[#D1FAE5] opacity-100' : 'bg-white opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#059669]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>After</span>
                  </div>
                  <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#0B0B0F]">
                    <code>{`const rows = await repo.findOwned(orgId);\nreturn res.json({ verified: true, rows });`}</code>
                  </pre>
                </div>
              </div>

              <div className="font-mono text-xs font-bold text-[#3F3F46]">
                {activeSlide.stackLine}
              </div>
            </div>
          )}
        </div>

        {/* Right: Metrics & Concise Bullets */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-sm font-semibold text-[#3F3F46]">
              {activeSlide.subtitle}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-4">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-xs font-bold text-[#52525B]">
                    {metric.label}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-base font-extrabold tabular-nums ${
                      showBefore ? 'text-[#DC2626]' : 'text-[#059669]'
                    }`}
                  >
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-4 space-y-2">
              {bulletPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-semibold text-[#0B0B0F]"
                >
                  {showBefore ? (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                  )}
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0B0B0F] pt-4">
            <span className="font-mono text-xs font-bold text-[#52525B] tabular-nums">
              0{activeIndex + 1} / 0{slideCount}
            </span>
            {onOrderShowcase ? (
              <button
                type="button"
                data-cursor="cta"
                onClick={() => onOrderShowcase(activeSlide.id)}
                className="gumroad-btn-pink rounded-xl px-4 py-2 text-xs font-extrabold whitespace-nowrap shrink-0"
              >
                Order Similar
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Slide Selector Tabs */}
      <div className="mt-5 grid gap-2 sm:grid-cols-4">
        {SHOWCASE_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-xl border-2 border-[#0B0B0F] px-3 py-2 text-left transition-colors ${
                isActive
                  ? 'bg-[#FFC900] text-[#0B0B0F]'
                  : 'bg-[#F4F4F0] text-[#3F3F46] hover:bg-white'
              }`}
            >
              <div className="font-mono text-[11px] font-bold">0{idx + 1}</div>
              <div className="truncate text-xs font-extrabold">
                {slide.category}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
