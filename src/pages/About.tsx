import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { SectionHeading } from '../components/SectionHeading';
import { MediaFrame } from '../components/MediaFrame';

export function About() {
  usePageTitle(
    'Behind SIMUL FX — About | Independent Forex Trader',
    'Learn about the trading philosophy, personal approach to currency markets, and long-term vision behind SIMUL FX.'
  );

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading
            as="h1"
            kicker="Personal Story & Ethos"
            title={SITE_CONTENT.about.heading}
            subtitle={SITE_CONTENT.about.lead}
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Editorial Portrait Slot */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <GlassCard variant="elevated" className="p-3">
                <div className="relative rounded-xl overflow-hidden aspect-[3/4]">
                  <MediaFrame
                    src={SITE_CONTENT.media.aboutPortrait}
                    alt={SITE_CONTENT.media.aboutPortraitAlt}
                    fallbackTitle="SIMUL FX Portrait"
                    eager
                    className="w-full h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070B13]/90 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-4 right-4 glass-panel-deep rounded-xl p-4">
                    <p className="font-display text-sm font-semibold text-[#EAF4FF]">
                      {SITE_CONTENT.brand.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#52C8F5]">
                      {SITE_CONTENT.brand.tagline}
                    </p>
                    <p className="mt-2 text-[11px] text-[#91A3BA]">
                      {SITE_CONTENT.media.portraitPlaceholderNote}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Editorial Content Panel */}
            <div className="lg:col-span-7 space-y-6">
              {SITE_CONTENT.about.blocks.map((block, index) => (
                <Reveal key={block.title} delay={index * 0.05}>
                  <GlassCard className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <h2 className="font-display text-xl font-semibold text-[#EAF4FF]">
                        {block.title}
                      </h2>
                      <span className="font-mono text-xs tabular-nums text-[#52C8F5]/80">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#91A3BA]">
                      {block.content}
                    </p>
                  </GlassCard>
                </Reveal>
              ))}

              <Reveal delay={0.25}>
                <GlassCard
                  variant="elevated"
                  className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#EAF4FF]">
                      Explore Trading Expertise &amp; Connect
                    </h3>
                    <p className="mt-1 text-sm text-[#91A3BA]">
                      Review the core pillars behind daily market preparation or reach out directly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <GlassButton to="/expertise" variant="secondary" size="md">
                      <span>Expertise</span>
                    </GlassButton>
                    <GlassButton to="/contact" variant="primary" size="md">
                      <span>Let&apos;s Connect</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
