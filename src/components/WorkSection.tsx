import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { PROJECTS, type ProjectCategory } from '@/data/webwale';
import { playSoftClick } from '@/lib/sound';
import { cn } from '@/lib/utils';

type FilterTab = 'all' | ProjectCategory;

const INITIAL_VISIBLE = 6;

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: `All Builds (${PROJECTS.length})` },
  { id: 'web', label: 'Web & Brand' },
  { id: 'saas', label: 'E-Com & SaaS' },
  { id: 'app', label: 'Mobile Apps' },
];

export function WorkSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeTab === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === activeTab);
  const hasMore = filtered.length > INITIAL_VISIBLE;
  const visibleProjects = hasMore && !showAll ? filtered.slice(0, INITIAL_VISIBLE) : filtered;
  const remainingCount = filtered.length - INITIAL_VISIBLE;

  return (
    <section id="work" className="border-b-[1.5px] border-border/30 py-14 sm:py-24 dark:border-orange-50/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header + Masterji-style tracked tabs */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="masterji-label text-brand">02 // Selected Work</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Selected work that moves the needle
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every project blends information architecture, clean component craft, and technical
              SEO. We turn businesses into recognizable online brands.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-brand" /> Strategy &amp; architecture
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-brand" /> Design systems
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-brand" /> SEO &amp; launch support
              </span>
            </div>
          </div>

          {/* Masterji square underline/segmented tab switcher (2x2 neat grid on phones, single row on sm+) */}
          <div
            role="tablist"
            aria-label="Filter WebWale portfolio"
            className="grid w-full shrink-0 grid-cols-2 gap-1 border-[1.5px] border-border bg-card p-1 shadow-tactile-sm sm:inline-flex sm:w-auto sm:flex-nowrap sm:gap-0 dark:border-orange-50/15"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    playSoftClick(640);
                    setActiveTab(tab.id);
                    setShowAll(false);
                  }}
                  className={cn(
                    'relative min-h-10 shrink-0 cursor-pointer px-2.5 py-2 text-center font-mono text-[10px] font-semibold tracking-wider whitespace-nowrap uppercase transition-colors sm:min-h-0 sm:px-3 sm:text-[11px]',
                    selected
                      ? 'text-white dark:text-[#141518]'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="work-tab-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-foreground"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Framed Showcase Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSoftClick(690)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.2) }}
              className="group flex flex-col overflow-hidden rounded-xl border-[1.5px] border-border bg-card shadow-tactile transition-all duration-200 hover:-translate-y-1 hover:shadow-tactile-lg dark:border-orange-50/15 dark:hover:border-orange-50/35"
            >
              {/* Dark framed preview bezel inspired by Neuromind + ChaiUI */}
              <div className="relative aspect-[16/10] overflow-hidden border-b-[1.5px] border-border bg-obsidian p-3 dark:border-orange-50/15">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                  </div>
                  <span className="border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-butter uppercase">
                    {project.badge}
                  </span>
                </div>

                <div className="h-[calc(100%-1.5rem)] overflow-hidden rounded-md border border-white/15 bg-black/40">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Project metadata */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-foreground group-hover:text-brand">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.domain}
                      </span>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-border bg-background text-foreground transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white dark:border-orange-50/20">
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                {project.metric && (
                  <div className="mt-4 border-t border-border/15 pt-3 dark:border-orange-50/10">
                    <span className="masterji-label inline-flex items-center gap-1.5 text-[10px] text-emerald-700 dark:text-emerald-400">
                      <span className="size-1.5 rounded-full bg-current" />
                      {project.metric}
                    </span>
                  </div>
                )}
              </div>
            </motion.a>
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex flex-col items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="lg"
              aria-expanded={showAll}
              onClick={() => {
                playSoftClick(640);
                setShowAll((prev) => !prev);
              }}
              iconRight={
                showAll ? (
                  <ChevronUp className="size-4 text-brand" />
                ) : (
                  <ChevronDown className="size-4 text-brand" />
                )
              }
              className="min-h-11 w-full border-border/70 px-7 text-sm shadow-tactile-sm sm:w-auto dark:border-orange-50/20"
            >
              {showAll ? 'Show Less Work' : `View More Work (+${remainingCount})`}
            </Button>
            <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              Showing {visibleProjects.length} of {filtered.length} builds
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
