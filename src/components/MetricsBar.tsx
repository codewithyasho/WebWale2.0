import { METRICS } from '@/data/webwale';

export function MetricsBar() {
  return (
    <section
      aria-label="Agency track record"
      className="border-b-[1.5px] border-border bg-obsidian py-12 text-white dark:border-orange-50/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/15">
          {METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col items-start md:px-8 first:md:pl-0 last:md:pr-0">
              <span
                className={
                  metric.accent === 'brand'
                    ? 'font-mono text-3xl font-bold tracking-tight text-brand sm:text-4xl'
                    : 'font-mono text-3xl font-bold tracking-tight text-butter sm:text-4xl'
                }
              >
                {metric.value}
              </span>
              <span className="mt-2 font-mono text-[11px] font-medium tracking-[0.12em] text-neutral-300 uppercase">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
