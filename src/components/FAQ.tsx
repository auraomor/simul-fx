import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../data/siteContent';
import { GlassCard } from './GlassCard';
import { GlassButton } from './GlassButton';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function FAQ() {
  const { heading, subtitle, items } = SITE_CONTENT.faq;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 border-t border-[rgba(170,205,255,0.08)]"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Editorial Header */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div id="faq-section-heading">
                <SectionHeading
                  kicker="Questions & Clarity"
                  title={heading}
                  subtitle={subtitle}
                />
              </div>

              <GlassCard variant="elevated" className="mt-8 p-6">
                <p className="font-display text-base font-semibold text-[#EAF4FF]">
                  Have a specific question?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#91A3BA]">
                  For collaborations or direct inquiries about SIMUL FX, reach out through any official channel.
                </p>
                <div className="mt-5">
                  <GlassButton to="/contact" variant="secondary" size="md">
                    <span>Connect Directly</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </GlassButton>
                </div>
              </GlassCard>
            </div>

            {/* Right Glass Accordion List */}
            <div className="lg:col-span-7 space-y-3.5">
              {items.map((item, idx) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <GlassCard
                    key={item.id}
                    variant={isOpen ? 'elevated' : 'default'}
                    interactive
                    className="overflow-hidden"
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full min-h-[60px] px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#91A3BA] mb-1.5">
                            <span className="font-mono tabular-nums text-[#52C8F5]">
                              0{idx + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.topic}</span>
                          </div>
                          <span className="block font-display text-base sm:text-lg font-semibold text-[#EAF4FF] leading-snug">
                            {item.question}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`glass-icon-tile w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 border-[#52C8F5]/40' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4 text-[#52C8F5]" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 1, height: 'auto' }
                          }
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: shouldReduceMotion ? 0.01 : 0.24,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[rgba(170,205,255,0.09)]">
                            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#91A3BA]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
