import { ArrowDownRight, Globe, Layers, Smartphone, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

import { AnimatedBadge } from '@/components/animated-badge';
import { RotatingWord } from '@/components/rotating-word';
import { Button } from '@/components/ui/button';
import { Highlight } from '@/components/ui/highlight';
import { LiveDot } from '@/components/ui/live-dot';
import { HERO_ROTATING_WORDS, MARQUEE_ITEMS } from '@/data/webwale';
import { playSoftClick } from '@/lib/sound';

const FLOATING_PILLARS = [
  {
    label: 'BRAND + UI',
    icon: Layers,
    position: 'top-24 left-6 xl:left-12',
    style: 'bg-brand text-white border-border',
  },
  {
    label: 'WEB + ECOM',
    icon: Globe,
    position: 'top-24 right-6 xl:right-12',
    style: 'bg-card text-foreground border-border',
  },
  {
    label: 'MOBILE APPS',
    icon: Smartphone,
    position: 'bottom-20 left-6 xl:left-14',
    style: 'bg-obsidian text-white border-border dark:border-orange-50/20',
  },
  {
    label: 'AI + SEO #1',
    icon: Sparkles,
    position: 'bottom-20 right-6 xl:right-14',
    style: 'bg-butter text-[#141518] border-[#141518]',
  },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-32">
      {/* Subtle ChaiUI top warm glow visible in both themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl dark:bg-brand/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 sm:px-8 sm:pb-24">
        {/* Desktop flanking capability badges inspired by Neuromind Solutions */}
        {FLOATING_PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 + idx * 0.08 }}
              className={`hidden lg:flex lg:flex-col lg:items-center lg:gap-2 lg:absolute ${item.position} z-10`}
            >
              <div
                className={`flex size-14 items-center justify-center rounded-2xl border-[1.5px] shadow-tactile transition-transform duration-200 hover:-translate-y-1.5 ${item.style}`}
              >
                <Icon className="size-6" />
              </div>
              <span className="masterji-label text-[10px] text-muted-foreground">{item.label}</span>
            </motion.div>
          );
        })}

        {/* Centered Hero Core */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <AnimatedBadge className="mb-5 max-w-full sm:mb-6">
            <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs">
              <LiveDot tone="success" className="text-[10px] font-mono uppercase tracking-wider sm:text-[11px]">
                Taking Projects
              </LiveDot>
              <span className="hidden text-muted-foreground sm:inline">·</span>
              <span className="font-mono tracking-wide">Pune &amp; PCMC Web Studio</span>
            </span>
          </AnimatedBadge>

          <h1 className="font-display text-[32px] leading-[1.08] font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[66px]">
            <span className="block">WE DESIGN &amp; SHIP</span>
            <span className="my-3 inline-flex max-w-full items-center justify-center rounded-full border-2 border-border bg-card px-4 py-1.5 text-[19px] shadow-tactile sm:px-7 sm:py-2 sm:text-4xl md:text-[42px] dark:border-orange-50/25 dark:bg-obsidian-soft">
              <RotatingWord
                words={HERO_ROTATING_WORDS}
                className="font-display font-bold whitespace-nowrap text-foreground"
              />
            </span>
            <span className="block text-brand">THAT FEEL PREMIUM.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            WebWale blends strategy, design systems, and engineering in one studio. We build{' '}
            <Highlight>fast, polished websites</Highlight> and mobile apps that rank on Google and
            turn visitors into paying clients.
          </p>

          {/* ChaiUI asymmetric button pair */}
          <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
            <Button asChild variant="solid" size="lg" className="min-h-11 w-full px-7 text-sm sm:w-auto">
              <a href="#work" onClick={() => playSoftClick(660)}>
                See our work
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              iconRight={<ArrowDownRight className="size-4 text-brand" />}
              className="min-h-11 w-full border-border/70 px-7 text-sm sm:w-auto dark:border-orange-50/20"
            >
              <a href="#packages" onClick={() => playSoftClick(580)}>
                Start a project
              </a>
            </Button>
          </div>

          {/* Mobile/tablet capability pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 lg:hidden">
            {FLOATING_PILLARS.map((item) => (
              <span
                key={item.label}
                className="masterji-label border border-border/40 bg-card px-2.5 py-1 text-[10px] text-muted-foreground dark:border-orange-50/15"
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Full-width Studio Marquee Strip */}
      <div className="overflow-hidden border-y-[1.5px] border-border bg-obsidian py-3.5 text-butter dark:border-orange-50/15">
        <div className="marquee-track flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 font-mono text-xs font-semibold tracking-[0.16em] uppercase sm:text-[13px]">
              <span>{item}</span>
              <span className="text-brand" aria-hidden="true">
                ★
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
