import { ShieldCheck } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { GlassCard } from '../components/GlassCard';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';

export function Contact() {
  usePageTitle(
    "Let's Connect — SIMUL FX | Official Channels",
    'Connect with SIMUL FX for collaborations, professional inquiries, and market conversations via WhatsApp, Telegram, or Facebook.'
  );

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading
            as="h1"
            kicker="Direct Communication"
            title={SITE_CONTENT.contact.heading}
            subtitle={SITE_CONTENT.contact.subtitle}
          />

          <Reveal className="mt-12">
            <SocialLinks variant="cards" />
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard variant="elevated" className="mt-10 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="glass-icon-tile w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck
                    className="w-5 h-5 text-[#52C8F5]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#EAF4FF]">
                    Verified Personal Channels Only
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#91A3BA]">
                    {SITE_CONTENT.contact.note} Always verify you are communicating through the official WhatsApp, Telegram, or Facebook links listed above.
                  </p>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
