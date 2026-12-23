import { Code2, MessageSquareText, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

import { PROCESS_STEPS } from '@/data/webwale';

const STEP_ICONS = [MessageSquareText, Code2, Rocket];

export function ProcessSection() {
  return (
    <section id="process" className="border-b-[1.5px] border-border/30 py-14 sm:py-24 dark:border-orange-50/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="masterji-label text-brand">04 // How We Work</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              No drama. Just clean delivery.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            From kickoff token to production domain or Play Store release, you see real progress at
            every milestone.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Rocket;
            return (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-xl border-[1.5px] border-border bg-card p-6 shadow-tactile transition-transform duration-200 hover:-translate-y-1 dark:border-orange-50/15"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-border/15 pb-4 dark:border-orange-50/10">
                    <span className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-border bg-obsidian font-mono text-sm font-bold text-butter dark:border-orange-50/20">
                      {item.step}
                    </span>
                    <span className="flex size-9 items-center justify-center border border-border/30 bg-background text-brand dark:border-orange-50/15">
                      <Icon className="size-4" />
                    </span>
                  </div>

                  <span className="masterji-label mt-5 block text-[10px] text-muted-foreground">
                    {item.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
