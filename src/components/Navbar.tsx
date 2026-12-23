import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { ThemeSwitcher } from '@/components/theme-switcher';
import { Button } from '@/components/ui/button';
import { CONTACT } from '@/data/webwale';
import { isSoundEnabled, playSoftClick, setSoundEnabled } from '@/lib/sound';
import { cn } from '@/lib/utils';

type NavbarProps = {
  isLegalPage?: boolean;
  onNavigateHome?: () => void;
};

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Packages', href: '#packages' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
];

export function Navbar({ isLegalPage = false, onNavigateHome }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playSoftClick(700);
  };

  const handleNavClick = (href: string) => {
    playSoftClick();
    setMobileOpen(false);
    if (isLegalPage && onNavigateHome) {
      onNavigateHome();
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <>
      {/* Neuromind-style top scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#141518] via-brand to-amber-300 dark:from-white dark:via-brand"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header className="fixed top-3 right-0 left-0 z-40 px-3 sm:top-4 sm:px-4">
        <div
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-[1.5px] px-3 py-1.5 transition-all duration-200 sm:gap-4 sm:px-5 sm:py-2',
            'bg-card/90 backdrop-blur-md',
            scrolled
              ? 'shadow-tactile border-border bg-card/98 dark:border-orange-50/25'
              : 'shadow-tactile-sm border-border/80 dark:border-orange-50/15',
          )}
        >
          {/* Logo */}
          <a
            href={isLegalPage ? '/' : '#top'}
            onClick={(e) => {
              playSoftClick();
              if (isLegalPage && onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="flex shrink-0 items-center rounded-full bg-obsidian px-3 py-1 outline-none transition-transform hover:scale-[1.02] dark:bg-transparent dark:px-1"
            aria-label="WebWale home"
          >
            <img
              src="/images/logo.PNG"
              alt="WebWale"
              className="h-7 w-auto object-contain"
            />
          </a>

          {/* Center desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={isLegalPage ? `/${item.href}` : item.href}
                onClick={(e) => {
                  if (isLegalPage) {
                    e.preventDefault();
                    handleNavClick(item.href);
                  } else {
                    playSoftClick();
                  }
                }}
                className="rounded-full px-3.5 py-1.5 font-display text-sm font-medium text-muted-foreground transition-colors hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right utility controls + ChaiUI asymmetric CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Mute UI clicks' : 'Enable UI clicks'}
              title={soundOn ? 'UI sounds on' : 'UI sounds muted'}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-brand focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            </button>

            <ThemeSwitcher />

            <Button asChild variant="solid" size="sm" className="hidden sm:inline-flex">
              <a
                href={CONTACT.whatsappPrimary}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSoftClick(680)}
              >
                Contact us
              </a>
            </Button>

            <button
              type="button"
              onClick={() => {
                playSoftClick();
                setMobileOpen((v) => !v);
              }}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border text-foreground lg:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="mx-auto mt-2 max-w-6xl rounded-xl border-[1.5px] border-border bg-card p-4 shadow-tactile lg:hidden dark:border-orange-50/15">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={isLegalPage ? `/${item.href}` : item.href}
                  onClick={(e) => {
                    if (isLegalPage) e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="rounded-lg px-3 py-3 font-display text-base font-medium text-foreground transition-colors hover:bg-muted hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 border-t border-border/40 pt-3">
              <Button asChild variant="solid" size="lg" className="w-full">
                <a href={CONTACT.whatsappPrimary} target="_blank" rel="noopener noreferrer">
                  Contact us on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
