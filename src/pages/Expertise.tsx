import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { SectionHeading } from '../components/SectionHeading';
import { ExpertiseIcon } from '../components/ExpertiseIcon';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Macro & Session Preparation',
    detail:
      'Review economic calendar catalysts, currency strength context, and higher-timeframe bias before active sessions open.',
  },
  {
    step: '02',
    title: 'Structural Mapping',
    detail:
      'Mark clean swing highs, swing lows, and liquidity areas without overcrowding the workspace with redundant indicators.',
  },
  {
    step: '03',
    title: 'Predefined Risk Execution',
    detail:
      'Calculate fixed fractional position sizing and invalidation placement prior to committing capital to any setup.',
  },
  {
    step: '04',
    title: 'Objective Post-Session Review',
    detail:
      'Log rule compliance, market behavior, and mental composure after closing charts to refine consistency.',
  },
];

export function Expertise() {
  usePageTitle(
    'Trading Expertise — SIMUL FX | Market Structure & Risk Management',
    'Explore the core Forex trading pillars of SIMUL FX: market knowledge, technical analysis, market structure, risk management, psychology, and discipline.'
  );

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading
            as="h1"
            kicker="Core Capabilities"
            title={SITE_CONTENT.expertise.heading}
            subtitle={SITE_CONTENT.expertise.subtitle}
          />

          {/* 6 Expertise Pillars */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONTENT.expertise.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <GlassCard
                  interactive
                  className="p-7 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="glass-icon-tile w-12 h-12 rounded-xl flex items-center justify-center">
                        <ExpertiseIcon name={item.iconName} />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#52C8F5]/80">
                        {item.number}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-[#EAF4FF]">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#91A3BA]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[rgba(170,205,255,0.1)]">
                    <p className="text-xs text-[#91A3BA]">{item.focus}</p>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          {/* Structured Workflow Section */}
          <Reveal delay={0.15}>
            <div className="mt-16 sm:mt-24">
              <SectionHeading
                kicker="Operating Framework"
                title="How Every Session Is Structured"
                subtitle="Consistency is rarely an accident—it is the result of repeating a calm, structured workflow before, during, and after market hours."
              />

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                {PROCESS_STEPS.map((item) => (
                  <GlassCard key={item.step} className="p-6 sm:p-7">
                    <p className="font-mono text-xs tabular-nums text-[#52C8F5]">
                      Step {item.step}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#EAF4FF]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#91A3BA]">
                      {item.detail}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bottom CTA */}
          <Reveal delay={0.2}>
            <GlassCard
              variant="elevated"
              className="mt-14 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div>
                <h2 className="font-display text-xl font-semibold text-[#EAF4FF]">
                  Interested in Trading Insights or Direct Conversation?
                </h2>
                <p className="mt-1.5 text-sm text-[#91A3BA]">
                  Read educational notes or reach out through official channels.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <GlassButton to="/insights" variant="secondary" size="md">
                  <span>Trading Insights</span>
                </GlassButton>
                <GlassButton to="/contact" variant="primary" size="md">
                  <span>Connect Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
