import { Code2, FileText, Globe, Layers, Rocket, ShoppingBag, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

import { SERVICES, type ServiceItem } from '@/data/webwale';
import { cn } from '@/lib/utils';

const SERVICE_ICONS: Record<string, typeof Layers> = {
  'brand-web': Layers,
  'web-dev': Code2,
  'app-dev': Smartphone,
  ecommerce: ShoppingBag,
  'landing-pages': Globe,
  'content-copy': FileText,
  'seo-perf': Rocket,
};

function toneClasses(tone: ServiceItem['tone']) {
  if (tone === 'butter') {
    return 'bg-butter text-[#141518] border-[#141518] dark:bg-[#231d12] dark:text-amber-50 dark:border-amber-200/20';
  }
  if (tone === 'obsidian') {
    return 'bg-obsidian text-[#fcfaf6] border-[#141518] dark:bg-[#171920] dark:text-white dark:border-orange-50/20';
  }
  return 'bg-card text-card-foreground border-border dark:border-orange-50/15';
}

export function ServicesSection() {
  return (
    <section id="services" className="border-b-[1.5px] border-border/30 py-14 sm:py-24 dark:border-orange-50/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="masterji-label text-brand">01 // Capabilities</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Agency services built for modern brands
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            We help founders, creators, and growing businesses scale online with cohesive design,
            engineered performance, and search visibility.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Layers;
            const isSpanTwo = index === SERVICES.length - 1;
            const isObsidian = service.tone === 'obsidian';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                className={cn(
                  'group flex flex-col justify-between border-[1.5px] p-6 shadow-tactile transition-all duration-200 hover:-translate-y-1 hover:shadow-tactile-lg',
                  'rounded-none', // Masterji square sharpness
                  toneClasses(service.tone),
                  isSpanTwo && 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8',
                )}
              >
                <div className={cn('flex-1', isSpanTwo && 'lg:max-w-2xl')}>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        'font-mono text-xs font-bold tracking-widest',
                        isObsidian ? 'text-emerald-400' : 'text-brand',
                      )}
                    >
                      {service.index}
                    </span>
                    <span
                      className={cn(
                        'flex size-10 items-center justify-center border transition-transform duration-200 group-hover:rotate-3',
                        isObsidian
                          ? 'border-white/20 bg-white/10 text-butter'
                          : 'border-border/30 bg-background/80 text-foreground dark:border-orange-50/20',
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight">{service.title}</h3>
                  <p
                    className={cn(
                      'mt-2.5 text-sm leading-relaxed',
                      isObsidian
                        ? 'text-neutral-300'
                        : service.tone === 'butter'
                          ? 'text-[#39362e] dark:text-amber-100/80'
                          : 'text-muted-foreground',
                    )}
                  >
                    {service.summary}
                  </p>
                </div>

                <div
                  className={cn(
                    'mt-6 flex items-center justify-between border-t pt-4',
                    isObsidian
                      ? 'border-white/15'
                      : 'border-border/15 dark:border-orange-50/10',
                    isSpanTwo && 'lg:mt-0 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8',
                  )}
                >
                  <span
                    className={cn(
                      'masterji-label border px-2.5 py-1 text-[10px]',
                      isObsidian
                        ? 'border-white/20 bg-white/5 text-butter'
                        : 'border-border/25 bg-background/70 text-foreground dark:border-orange-50/20',
                    )}
                  >
                    {service.tag}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
