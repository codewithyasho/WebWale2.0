import { useEffect, useState } from 'react';

import { ChatbotWidget } from '@/components/ChatbotWidget';
import { CtaSection, Footer } from '@/components/CtaAndFooter';
import { FaqSection } from '@/components/FaqSection';
import { Hero } from '@/components/Hero';
import { LegalPage } from '@/components/LegalPage';
import { MetricsBar } from '@/components/MetricsBar';
import { Navbar } from '@/components/Navbar';
import { PackagesSection } from '@/components/PackagesSection';
import { ProcessSection } from '@/components/ProcessSection';
import { ServicesSection } from '@/components/ServicesSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ThemeProvider } from '@/components/theme-provider';
import { WorkSection } from '@/components/WorkSection';

type RouteView = 'home' | 'terms' | 'privacy' | 'refund';

const ROUTE_META: Record<RouteView, { title: string; description: string; canonical: string }> = {
  home: {
    title: 'WebWale | Best Web Design & Development Agency in Pune & PCMC',
    description:
      'WebWale is a top-rated web design and website development agency in Pune, PCMC, and Pimpri-Chinchwad. Custom websites, React web apps, e-commerce, mobile apps, and #1 Google SEO starting at ₹4,999.',
    canonical: 'https://webwale.web.app/',
  },
  terms: {
    title: 'Terms & Conditions - WebWale (Pune & PCMC)',
    description: 'Terms and conditions for WebWale web design, app development, and SEO services.',
    canonical: 'https://webwale.web.app/terms.html',
  },
  privacy: {
    title: 'Privacy & Policy - WebWale (Pune & PCMC)',
    description: 'Privacy policy for WebWale explaining how we collect, use, and protect client data.',
    canonical: 'https://webwale.web.app/privacy.html',
  },
  refund: {
    title: 'Refund Policy - WebWale (Pune & PCMC)',
    description: 'Refund policy for WebWale web and app development projects.',
    canonical: 'https://webwale.web.app/refund.html',
  },
};

function resolveRoute(pathname: string): RouteView {
  if (pathname.includes('terms')) return 'terms';
  if (pathname.includes('privacy')) return 'privacy';
  if (pathname.includes('refund')) return 'refund';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<RouteView>(() => resolveRoute(window.location.pathname));

  useEffect(() => {
    const onPop = () => setRoute(resolveRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);
  }, [route]);

  const navigateLegal = (slug: 'terms' | 'privacy' | 'refund') => {
    window.history.pushState({}, '', `/${slug}.html`);
    setRoute(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLegal = route !== 'home';

  return (
    <ThemeProvider defaultTheme="light" storageKey="webwale-theme">
      <div className="min-h-screen bg-background text-foreground">
        <Navbar isLegalPage={isLegal} onNavigateHome={navigateHome} />

        {route === 'home' ? (
          <main>
            <Hero />
            <ServicesSection />
            <MetricsBar />
            <WorkSection />
            <PackagesSection />
            <ProcessSection />
            <TestimonialsSection />
            <FaqSection />
            <CtaSection />
          </main>
        ) : (
          <LegalPage slug={route} onBackHome={navigateHome} />
        )}

        <Footer
          isLegalPage={isLegal}
          onNavigateLegal={navigateLegal}
          onNavigateHome={navigateHome}
        />

        <ChatbotWidget />
      </div>
    </ThemeProvider>
  );
}

export default App;
