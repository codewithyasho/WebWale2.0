import { Check, Send } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { CONTACT, PACKAGES } from '@/data/webwale';
import { playSoftClick } from '@/lib/sound';
import { cn } from '@/lib/utils';

export function PackagesSection() {
  const [selectedPkg, setSelectedPkg] = useState('Full Stack');
  const [clientName, setClientName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [projectNote, setProjectNote] = useState('');

  const handleLaunchBrief = (channel: 'whatsapp' | 'email') => {
    playSoftClick(700);
    const lines = [
      `Hi WebWale, I want to start a project.`,
      `Package: ${selectedPkg}`,
      clientName.trim() ? `Name: ${clientName.trim()}` : null,
      businessType.trim() ? `Business / Brand: ${businessType.trim()}` : null,
      projectNote.trim() ? `Goal: ${projectNote.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (channel === 'whatsapp') {
      const target = selectedPkg === 'App Development' ? CONTACT.whatsappAppDev : CONTACT.whatsappPrimary;
      window.open(`${target}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`WebWale Project Brief (${selectedPkg})`)}&body=${encodeURIComponent(lines)}`;
    }
  };

  return (
    <section id="packages" className="border-b-[1.5px] border-border/30 py-14 sm:py-24 dark:border-orange-50/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="masterji-label text-brand">03 // Transparent Pricing</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Packages built to launch fast
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Pick the tier that fits your stage. Kickoff begins with a small token amount applied
            directly toward your final build.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={cn(
                'flex flex-col justify-between border-[1.5px] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1',
                pkg.featured
                  ? 'border-border bg-obsidian text-white shadow-tactile-lg dark:border-brand/60 dark:bg-[#171920]'
                  : 'border-border bg-card text-card-foreground shadow-tactile dark:border-orange-50/15',
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'masterji-label px-2.5 py-1 text-[10px]',
                      pkg.featured
                        ? 'bg-brand text-white'
                        : 'border border-border/30 bg-muted text-muted-foreground dark:border-orange-50/15',
                    )}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">{pkg.name}</h3>
                <p
                  className={cn(
                    'mt-2 text-sm leading-relaxed',
                    pkg.featured ? 'text-neutral-300' : 'text-muted-foreground',
                  )}
                >
                  {pkg.summary}
                </p>

                <div className="mt-6 flex items-baseline gap-2.5 border-y border-current/15 py-4">
                  <span className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">
                    {pkg.price}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-xs',
                      pkg.featured ? 'text-butter' : 'text-muted-foreground',
                    )}
                  >
                    {pkg.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          'mt-0.5 size-4 shrink-0',
                          pkg.featured ? 'text-brand' : 'text-brand',
                        )}
                      />
                      <span className={pkg.featured ? 'text-neutral-100' : 'text-foreground'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                {pkg.featured ? (
                  <Button asChild variant="solid" size="lg" className="w-full bg-brand text-white hover:bg-brand/90 dark:bg-brand dark:text-white dark:hover:bg-brand/90">
                    <a href={pkg.ctaHref} target="_blank" rel="noopener noreferrer" onClick={() => playSoftClick(680)}>
                      {pkg.ctaLabel}
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="outline" size="lg" className="w-full border-border/50 dark:border-orange-50/20">
                    <a href={pkg.ctaHref} target="_blank" rel="noopener noreferrer" onClick={() => playSoftClick(640)}>
                      {pkg.ctaLabel}
                    </a>
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Masterji-inspired Underline Field Quick Brief Builder */}
        <div className="mt-12 border-[1.5px] border-border bg-card p-6 shadow-tactile sm:p-8 dark:border-orange-50/15">
          <div className="flex flex-col justify-between gap-4 border-b border-border/20 pb-5 md:flex-row md:items-center dark:border-orange-50/10">
            <div>
              <span className="masterji-label text-brand">Instant Scope Builder</span>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-foreground">
                Send your project brief in 20 seconds
              </h3>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose package for brief">
              {PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    setSelectedPkg(pkg.name);
                  }}
                  className={cn(
                    'min-h-10 cursor-pointer border px-3.5 py-2 font-mono text-[11px] font-semibold tracking-widest uppercase transition-colors',
                    selectedPkg === pkg.name
                      ? 'border-brand bg-brand text-white'
                      : 'border-border/35 bg-background text-muted-foreground hover:text-foreground dark:border-orange-50/15',
                  )}
                >
                  {pkg.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <label className="block">
              <span className="masterji-label text-muted-foreground">Your Name</span>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Rohan Patil"
                className="masterji-input mt-1 text-foreground placeholder:text-muted-foreground/60"
              />
            </label>

            <label className="block">
              <span className="masterji-label text-muted-foreground">Brand / Industry</span>
              <input
                type="text"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                placeholder="e.g. Clinic, Cafe, SaaS, Portfolio"
                className="masterji-input mt-1 text-foreground placeholder:text-muted-foreground/60"
              />
            </label>

            <label className="block">
              <span className="masterji-label text-muted-foreground">What do you want to launch?</span>
              <input
                type="text"
                value={projectNote}
                onChange={(e) => setProjectNote(e.target.value)}
                placeholder="e.g. Store with Razorpay + SEO"
                className="masterji-input mt-1 text-foreground placeholder:text-muted-foreground/60"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              Selected tier: <strong className="font-mono text-foreground">{selectedPkg}</strong> · Direct
              conversation with WebWale developers.
            </p>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Button
                type="button"
                variant="solid"
                size="lg"
                onClick={() => handleLaunchBrief('whatsapp')}
                iconRight={<Send className="size-3.5" />}
                className="min-h-11 w-full sm:w-auto"
              >
                Send via WhatsApp
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => handleLaunchBrief('email')}
                className="min-h-11 w-full border-border/50 sm:w-auto dark:border-orange-50/20"
              >
                Send via Email
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
