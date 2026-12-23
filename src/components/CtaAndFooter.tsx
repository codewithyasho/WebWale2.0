import { Mail, MessageCircle, Smartphone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CONTACT } from '@/data/webwale';
import { playSoftClick } from '@/lib/sound';

type FooterProps = {
  onNavigateLegal: (slug: 'terms' | 'privacy' | 'refund') => void;
  onNavigateHome: () => void;
  isLegalPage?: boolean;
};

export function CtaSection() {
  return (
    <section
      id="contact"
      className="border-b-[1.5px] border-border bg-obsidian py-20 text-white sm:py-28 dark:border-orange-50/15"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-butter uppercase">
          <span className="text-emerald-400">★</span> Ready to build <span className="text-emerald-400">★</span>
        </span>

        <h2 className="mt-6 font-display text-3xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
          READY TO BUILD A SITE <span className="block text-brand">PEOPLE REMEMBER?</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
          Tell us about your goals and we will map the right package, architecture, and launch
          timeline for your brand.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
          <Button
            asChild
            variant="solid"
            size="lg"
            className="min-h-11 w-full bg-brand text-white hover:bg-brand/90 sm:w-auto dark:bg-brand dark:text-white dark:hover:bg-brand/90"
          >
            <a href="#packages" onClick={() => playSoftClick(680)}>
              View packages
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            iconRight={<MessageCircle className="size-4 text-emerald-400" />}
            className="min-h-11 w-full border-white/20 bg-white/5 text-white hover:bg-white/10 sm:w-auto"
          >
            <a
              href={CONTACT.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSoftClick(640)}
            >
              Chat on WhatsApp
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="min-h-11 w-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <a href={`mailto:${CONTACT.email}`} onClick={() => playSoftClick(600)}>
              Email us
            </a>
          </Button>
        </div>

        <p className="mt-7 font-mono text-xs text-neutral-400">
          Direct studio desk: <span className="text-butter">{CONTACT.whatsappPrimaryDisplay}</span> ·{' '}
          <span className="text-butter">{CONTACT.email}</span> ·{' '}
          <span className="text-butter">{CONTACT.alternateEmail}</span>
        </p>
      </div>
    </section>
  );
}

export function Footer({ onNavigateLegal, onNavigateHome, isLegalPage = false }: FooterProps) {
  const goSection = (hash: string) => {
    playSoftClick();
    if (isLegalPage) {
      onNavigateHome();
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <footer className="bg-card text-card-foreground">
      {/* Top tri-color structural accent stripe */}
      <div
        aria-hidden="true"
        className="h-[5px] w-full border-b border-border bg-gradient-to-r from-obsidian via-brand to-butter"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1.4fr_0.85fr_0.85fr]">
          {/* Brand Column */}
          <div>
            <a
              href="/"
              onClick={(e) => {
                if (isLegalPage) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
              className="inline-flex items-center rounded-full bg-obsidian px-3.5 py-1.5 dark:bg-transparent dark:px-0"
            >
              <img src="/images/logo.PNG" alt="WebWale logo" className="h-8 w-auto object-contain" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Web design, full-stack development, mobile apps, and SEO studio serving Pune, PCMC
              (Pimpri-Chinchwad), and modern brands across India.
            </p>
          </div>

          {/* Direct Inquiry Cards (Neuromind inspired tactile cards) */}
          <div>
            <h4 className="masterji-label text-foreground">Direct Inquiries</h4>
            <div className="mt-4 space-y-2.5">
              <a
                href={CONTACT.whatsappPrimary}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSoftClick()}
                className="flex items-center gap-3 border-[1.5px] border-border bg-background p-2.5 shadow-tactile-sm transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:bg-butter hover:text-[#141518] dark:border-orange-50/15 dark:hover:text-[#141518]"
              >
                <span className="flex size-8 shrink-0 items-center justify-center bg-emerald-500 text-white">
                  <MessageCircle className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase opacity-75">Web &amp; Studio</div>
                  <div className="truncate font-mono text-xs font-semibold">
                    {CONTACT.whatsappPrimaryDisplay}
                  </div>
                </div>
              </a>

              <a
                href={CONTACT.whatsappAppDev}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSoftClick()}
                className="flex items-center gap-3 border-[1.5px] border-border bg-background p-2.5 shadow-tactile-sm transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:bg-butter hover:text-[#141518] dark:border-orange-50/15 dark:hover:text-[#141518]"
              >
                <span className="flex size-8 shrink-0 items-center justify-center bg-brand text-white">
                  <Smartphone className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase opacity-75">App Developers</div>
                  <div className="truncate font-mono text-xs font-semibold">
                    {CONTACT.whatsappAppDevDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                onClick={() => playSoftClick()}
                className="flex items-center gap-3 border-[1.5px] border-border bg-background p-2.5 shadow-tactile-sm transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:bg-butter hover:text-[#141518] dark:border-orange-50/15 dark:hover:text-[#141518]"
              >
                <span className="flex size-8 shrink-0 items-center justify-center bg-obsidian text-white">
                  <Mail className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase opacity-75">Email</div>
                  <div className="font-mono text-[11px] font-semibold break-all">{CONTACT.email}</div>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT.alternateEmail}`}
                onClick={() => playSoftClick()}
                className="flex items-center gap-3 border-[1.5px] border-border bg-background p-2.5 shadow-tactile-sm transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:bg-butter hover:text-[#141518] dark:border-orange-50/15 dark:hover:text-[#141518]"
              >
                <span className="flex size-8 shrink-0 items-center justify-center bg-obsidian text-white">
                  <Mail className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase opacity-75">Alternate Email</div>
                  <div className="font-mono text-[11px] font-semibold break-all">
                    {CONTACT.alternateEmail}
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Studio Links */}
          <div>
            <h4 className="masterji-label text-foreground">Studio</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Selected Work', href: '#work' },
                { label: 'Packages', href: '#packages' },
                { label: '3-Step Process', href: '#process' },
                { label: 'Client Reviews', href: '#testimonials' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={isLegalPage ? `/${link.href}` : link.href}
                    onClick={(e) => {
                      if (isLegalPage) e.preventDefault();
                      goSection(link.href);
                    }}
                    className="inline-block text-muted-foreground transition-all hover:translate-x-1 hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="masterji-label text-foreground">Legal</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/terms.html"
                  onClick={(e) => {
                    e.preventDefault();
                    playSoftClick();
                    onNavigateLegal('terms');
                  }}
                  className="inline-block text-muted-foreground transition-all hover:translate-x-1 hover:text-brand"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  href="/privacy.html"
                  onClick={(e) => {
                    e.preventDefault();
                    playSoftClick();
                    onNavigateLegal('privacy');
                  }}
                  className="inline-block text-muted-foreground transition-all hover:translate-x-1 hover:text-brand"
                >
                  Privacy &amp; Policy
                </a>
              </li>
              <li>
                <a
                  href="/refund.html"
                  onClick={(e) => {
                    e.preventDefault();
                    playSoftClick();
                    onNavigateLegal('refund');
                  }}
                  className="inline-block text-muted-foreground transition-all hover:translate-x-1 hover:text-brand"
                >
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom strip (extra bottom/right clearance so fixed AI button never overlaps badges on small screens) */}
      <div className="border-t border-border/20 bg-muted/50 pt-4 pb-20 lg:pb-4 dark:border-orange-50/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-8 lg:pr-20">
          <p className="font-mono text-xs text-muted-foreground">
            © 2026 WebWale. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-border/35 bg-background px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase shadow-tactile-sm dark:border-orange-50/15">
              ⚡ Built for Speed &amp; SEO
            </span>
            <span className="border border-border/35 bg-background px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase shadow-tactile-sm dark:border-orange-50/15">
              Pune &amp; PCMC, India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
