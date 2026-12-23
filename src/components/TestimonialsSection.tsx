import { Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';

import { LiveDot } from '@/components/ui/live-dot';
import { TESTIMONIALS } from '@/data/webwale';
import { playSoftClick } from '@/lib/sound';
import { cn } from '@/lib/utils';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const prev = () => {
    playSoftClick();
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    playSoftClick();
    setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="border-b-[1.5px] border-border/30 py-14 sm:py-24 dark:border-orange-50/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="masterji-label text-brand">05 // Verified Clients</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Clients who love the craft
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Founders, creators, and teams across India who trusted WebWale to ship.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-border bg-card px-3.5 py-1.5 shadow-tactile-sm dark:border-orange-50/15">
              <LiveDot tone="success" className="font-mono text-[10px] tracking-widest uppercase">
                {TESTIMONIALS.length} Client Reviews
              </LiveDot>
            </span>

            <button
              type="button"
              onClick={() => {
                playSoftClick();
                setIsPaused((p) => !p);
              }}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] border-border bg-butter px-4 py-2 font-mono text-[11px] font-semibold tracking-widest text-[#141518] uppercase shadow-tactile-sm transition-colors hover:bg-obsidian hover:text-butter"
            >
              {isPaused ? <Play className="size-3" /> : <Pause className="size-3" />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>

        {/* Highlighted Featured Review + Controls */}
        <div className="mb-10 rounded-xl border-[1.5px] border-border bg-card p-6 shadow-tactile sm:p-8 dark:border-orange-50/15">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-amber-500" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <span className="masterji-label border border-border/25 px-2 py-0.5 text-[10px] text-muted-foreground dark:border-orange-50/15">
                  {TESTIMONIALS[activeIndex].tag}
                </span>
              </div>

              <blockquote className="mt-4 font-display text-lg leading-relaxed font-medium text-foreground sm:text-xl">
                &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
              </blockquote>

              <div className="mt-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-border bg-obsidian font-mono text-xs font-bold text-butter">
                  {TESTIMONIALS[activeIndex].name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-foreground">
                    {TESTIMONIALS[activeIndex].name}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    {TESTIMONIALS[activeIndex].role}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-border bg-background text-foreground shadow-tactile-sm transition-colors hover:bg-brand hover:text-white dark:border-orange-50/20"
              >
                <ChevronLeft className="size-4" />
              </button>
              <span className="min-w-14 text-center font-mono text-xs whitespace-nowrap text-muted-foreground">
                {String(activeIndex + 1).padStart(2, '0')} / {TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-border bg-background text-foreground shadow-tactile-sm transition-colors hover:bg-brand hover:text-white dark:border-orange-50/20"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Review Marquee */}
      <div
        className="overflow-hidden py-2"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="marquee-track flex w-max animate-review-marquee gap-5 px-4"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => {
            const realIndex = idx % TESTIMONIALS.length;
            const isSelected = realIndex === activeIndex;
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => {
                  playSoftClick();
                  setActiveIndex(realIndex);
                  setIsPaused(true);
                }}
                className={cn(
                  'flex w-[280px] shrink-0 cursor-pointer flex-col justify-between rounded-xl border-[1.5px] p-4 text-left transition-all duration-200 hover:-translate-y-1 sm:w-[350px] sm:p-5',
                  isSelected
                    ? 'border-brand bg-brand-soft shadow-tactile dark:bg-[#221810]'
                    : 'border-border bg-card shadow-tactile-sm dark:border-orange-50/15',
                )}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-obsidian font-mono text-[11px] font-bold text-butter">
                      {item.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-bold text-foreground">
                        {item.name}
                      </div>
                      <div className="truncate font-mono text-[11px] text-muted-foreground">
                        {item.role}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed italic text-muted-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-border/15 pt-3 font-mono text-[10px] font-semibold tracking-widest text-emerald-700 uppercase dark:border-orange-50/10 dark:text-emerald-400">
                  <Check className="size-3" />
                  <span>{item.tag}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
