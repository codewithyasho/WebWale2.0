import { ChevronDown, MapPin } from 'lucide-react';
import { useState } from 'react';

import { playSoftClick } from '@/lib/sound';
import { cn } from '@/lib/utils';

const SERVICE_AREAS = [
  'Pune',
  'PCMC',
  'Pimpri-Chinchwad',
  'Pimpri',
  'Chinchwad',
  'Wakad',
  'Hinjewadi',
  'Baner',
  'Nigdi',
  'Bhosari',
  'Akurdi',
];

const FAQS = [
  {
    q: 'Does WebWale serve clients in Pune, PCMC, and Pimpri-Chinchwad?',
    a: 'Yes. WebWale works directly with businesses, startups, clinics, manufacturers, and creators across Pune, PCMC (Pimpri-Chinchwad Municipal Corporation), Pimpri, Chinchwad, Wakad, Hinjewadi, Baner, Bhosari, and Nigdi, as well as clients across India.',
  },
  {
    q: 'How much does a website cost at WebWale in Pune & PCMC?',
    a: 'Starter websites start at ₹4,999 (1-week delivery with hosting, domain, and basic SEO), and Full Stack e-commerce, payment, AI automation, and SEO builds are ₹14,999 (3-week delivery). Custom mobile app quotes are tailored by scope.',
  },
  {
    q: 'Are WebWale websites optimized to rank on Google?',
    a: 'Yes. Every WebWale build includes semantic HTML, fast Core Web Vitals performance, structured schema markup, canonical URLs, and local SEO foundations tailored to help businesses rank in Pune and PCMC search results.',
  },
  {
    q: 'How fast can WebWale launch my website or mobile app?',
    a: 'Starter websites launch in 1 week and Full Stack web platforms launch in 3 weeks, with milestone previews throughout development.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="border-b-[1.5px] border-border/30 py-14 sm:py-20 dark:border-orange-50/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <span className="masterji-label text-brand">06 // Local Studio &amp; FAQ</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Web development across Pune &amp; PCMC
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-brand uppercase">
                <MapPin className="size-3.5" /> Service Areas:
              </span>
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="border border-border/25 bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground dark:border-orange-50/15"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border/20 border-[1.5px] border-border bg-card shadow-tactile dark:divide-orange-50/10 dark:border-orange-50/15">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      playSoftClick();
                      setOpenIndex(isOpen ? null : idx);
                    }}
                    className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:text-brand"
                  >
                    <span className="font-display text-sm font-semibold text-foreground sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'size-4 shrink-0 text-brand transition-transform duration-200',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border/15 bg-background/60 px-5 py-4 text-sm leading-relaxed text-muted-foreground dark:border-orange-50/10">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
