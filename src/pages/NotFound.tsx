import { ArrowLeft } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';

export function NotFound() {
  usePageTitle(
    'Page Not Found — SIMUL FX',
    'The requested page could not be found on SIMUL FX.'
  );

  return (
    <PageTransition>
      <section className="pt-16 pb-24 px-4 sm:px-6">
        <div className="max-w-[680px] mx-auto">
          <GlassCard variant="elevated" className="p-8 sm:p-12 text-center">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#52C8F5]">
              Error 404
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#EAF4FF]">
              Page Not Found
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#91A3BA]">
              The page you requested does not exist or may have moved. Use the navigation below to return to SIMUL FX.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <GlassButton to="/" variant="primary" size="md">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Return Home</span>
              </GlassButton>
              <GlassButton to="/insights" variant="secondary" size="md">
                <span>Trading Insights</span>
              </GlassButton>
            </div>
          </GlassCard>
        </div>
      </section>
    </PageTransition>
  );
}
