import { useEffect, useState } from 'react';

import { ChatbotWidget } from '@/components/ChatbotWidget';
import { CtaSection, Footer } from '@/components/CtaAndFooter';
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
