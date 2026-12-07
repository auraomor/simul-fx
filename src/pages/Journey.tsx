import { useEffect, useState } from 'react';
import { ArrowRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { SectionHeading } from '../components/SectionHeading';
import { MediaFrame } from '../components/MediaFrame';

export function Journey() {
  usePageTitle(
    'Trading Journey — SIMUL FX | Milestones & Workspace',
    'Follow the structured trading journey, guiding philosophy, and minimalist trading workspace of SIMUL FX.'
  );

  const [selectedImage, setSelectedImage] = useState<{
    title: string;
    caption: string;
    image: string;
    alt: string;
  } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading
            as="h1"
            kicker="Evolution & Process"
            title={SITE_CONTENT.journey.heading}
            subtitle={SITE_CONTENT.journey.subtitle}
          />

          {/* Timeline */}
          <div className="mt-14 relative">
            {/* Vertical hairline rail */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-[#52C8F5]/50 via-[#2563EB]/30 to-transparent"
            />

            <div className="space-y-6">
              {SITE_CONTENT.journey.milestones.map((milestone, idx) => (
                <Reveal key={milestone.id} delay={idx * 0.06}>
                  <div className="relative md:pl-16">
                    {/* Node marker */}
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute left-3 top-7 w-6 h-6 rounded-full glass-icon-tile items-center justify-center"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#52C8F5]" />
                    </div>

                    <GlassCard interactive className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#91A3BA]">
                        <span className="font-mono text-[#52C8F5] font-medium">
                          {milestone.phase}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{milestone.period}</span>
                      </div>

                      <h2 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#EAF4FF]">
                        {milestone.title}
                      </h2>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#91A3BA]">
                        {milestone.description}
                      </p>

                      <p className="mt-5 pt-4 border-t border-[rgba(170,205,255,0.1)] text-xs sm:text-sm text-[#EAF4FF]/85">
                        {milestone.reflection}
                      </p>
                    </GlassCard>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Workspace Gallery */}
          <Reveal delay={0.15}>
            <div className="mt-16 sm:mt-24">
              <SectionHeading
                kicker="Trading Environment"
                title="Workspace & Focus"
                subtitle="A quiet, uncluttered workstation helps keep attention on structure and rules rather than noise."
              />

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                {SITE_CONTENT.journey.workspaceGallery.map((item) => (
                  <GlassCard
                    key={item.id}
                    interactive
                    className="p-3 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedImage(item)}
                      className="group w-full text-left cursor-pointer"
                      aria-label={`Inspect ${item.title}`}
                    >
                      <div className="relative rounded-xl overflow-hidden aspect-[16/10]">
                        <MediaFrame
                          src={item.image}
                          alt={item.alt}
                          fallbackTitle={item.title}
                          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#070B13]/85 via-transparent to-transparent"
                        />
                        <div className="absolute top-3 right-3 glass-panel-deep w-9 h-9 rounded-lg flex items-center justify-center text-[#EAF4FF] opacity-80 group-hover:opacity-100 transition-opacity">
                          <Expand className="w-4 h-4" aria-hidden="true" />
                        </div>
                      </div>
                      <div className="px-3 pt-4 pb-2">
                        <h3 className="font-display text-base font-semibold text-[#EAF4FF]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#91A3BA]">
                          {item.caption}
                        </p>
                      </div>
                    </button>
                  </GlassCard>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bottom Navigation CTA */}
          <Reveal delay={0.2}>
            <GlassCard
              variant="elevated"
              className="mt-14 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div>
                <h2 className="font-display text-xl font-semibold text-[#EAF4FF]">
                  Ready for Direct Conversation?
                </h2>
                <p className="mt-1.5 text-sm text-[#91A3BA]">
                  Connect directly via WhatsApp, Telegram, or Facebook.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" size="md">
                <span>Contact SIMUL FX</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-[#070B13]/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { scale: 0.97, opacity: 0 }}
              animate={shouldReduceMotion ? undefined : { scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-elevated rounded-2xl max-w-4xl w-full p-3 sm:p-4"
            >
              <div className="flex items-center justify-between px-2 pb-3">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#EAF4FF]">
                    {selectedImage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#91A3BA]">
                    {selectedImage.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close workspace preview"
                  className="glass-btn-secondary w-11 h-11 rounded-full flex items-center justify-center text-[#EAF4FF] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="rounded-xl overflow-hidden aspect-[16/9]">
                <MediaFrame
                  src={selectedImage.image}
                  alt={selectedImage.alt}
                  fallbackTitle={selectedImage.title}
                  eager
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
