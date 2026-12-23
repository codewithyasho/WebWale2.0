import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CONTACT, LEGAL_DOCS } from '@/data/webwale';
import { playSoftClick } from '@/lib/sound';

type LegalPageProps = {
  slug: 'terms' | 'privacy' | 'refund';
  onBackHome: () => void;
};

export function LegalPage({ slug, onBackHome }: LegalPageProps) {
  const doc = LEGAL_DOCS[slug];

  return (
    <main className="pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mb-8">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              playSoftClick();
              onBackHome();
            }}
            className="border-border/50 dark:border-orange-50/20"
          >
            <ArrowLeft className="size-3.5" />
            Back to WebWale
          </Button>
        </div>

        <div className="border-[1.5px] border-border bg-card p-6 shadow-tactile sm:p-10 dark:border-orange-50/15">
          <span className="masterji-label text-brand">Legal Documentation</span>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {doc.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-border/15 pt-5 font-mono text-xs text-muted-foreground dark:border-orange-50/10">
            <span className="border border-border/25 bg-background px-3 py-1 dark:border-orange-50/15">
              Last updated: {doc.updated}
            </span>
            <span className="border border-border/25 bg-background px-3 py-1 dark:border-orange-50/15">
              Applies to: {doc.appliesTo}
            </span>
            <a
              href={`mailto:${CONTACT.email}`}
              className="border border-border/25 bg-background px-3 py-1 text-brand hover:underline dark:border-orange-50/15"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {doc.sections.map((section) => (
            <article
              key={section.number}
              className="border-[1.5px] border-border bg-card p-6 shadow-tactile-sm dark:border-orange-50/15"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-brand">
                {section.number}
              </span>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-foreground">
                {section.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-brand" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
