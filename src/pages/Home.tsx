import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { SectionHeading } from '../components/SectionHeading';
import { MediaFrame } from '../components/MediaFrame';
import { ExpertiseIcon } from '../components/ExpertiseIcon';
import { SocialLinks } from '../components/SocialLinks';
import { FAQ } from '../components/FAQ';

export function Home() {
  usePageTitle(
    'SIMUL FX — Independent Forex Trader | Precision & Discipline',
    'Official personal brand of SIMUL FX, an independent Forex trader focused on market structure, disciplined risk management, and structured execution.'
  );

  const shouldReduceMotion = useReducedMotion();
  const featuredArticle =
    SITE_CONTENT.insights.articles.find((a) => a.featured) ??
    SITE_CONTENT.insights.articles[0];
  const secondaryArticles = SITE_CONTENT.insights.articles
    .filter((a) => a.slug !== featuredArticle.slug)
    .slice(0, 2);

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Typographic Anchor */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#52C8F5] mb-4">
                {SITE_CONTENT.hero.eyebrow}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-[#EAF4FF] leading-[1.03] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.5rem)' }}
              >
                {SITE_CONTENT.hero.headline}
              </h1>

              <p className="mt-4 font-display text-xl sm:text-2xl font-semibold text-[#EAF4FF]/90 leading-snug [text-wrap:balance]">
                {SITE_CONTENT.hero.subheadline}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#91A3BA] max-w-xl">
                {SITE_CONTENT.hero.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <GlassButton to="/about" variant="primary" size="lg">
                  <span>{SITE_CONTENT.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>

                <GlassButton to="/contact" variant="secondary" size="lg">
                  <span>{SITE_CONTENT.hero.secondaryCta}</span>
                </GlassButton>
              </div>
            </div>

            {/* Right Cinematic Workspace Visual + Soft Glass Info Panel */}
            <div className="lg:col-span-6 relative flex flex-col">
              <GlassCard
                variant="elevated"
                className="relative overflow-hidden p-2.5 sm:p-3 h-full min-h-[360px] sm:min-h-[440px] flex flex-col"
              >
                <div className="relative flex-1 rounded-xl overflow-hidden min-h-[300px]">
                  <MediaFrame
                    src={SITE_CONTENT.media.heroWorkspace}
                    alt={SITE_CONTENT.media.heroWorkspaceAlt}
                    fallbackTitle="SIMUL FX Trading Studio"
                    eager
                    className="w-full h-full min-h-[300px] lg:h-full"
                  />
                  {/* Scrim for guaranteed legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070B13]/90 via-[#070B13]/25 to-transparent pointer-events-none"
                  />

                  {/* Subtle floating glass decorative tile */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [0, -6, 0] }
                    }
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="hidden sm:flex absolute top-4 right-4 glass-panel-deep rounded-xl px-3.5 py-2.5 items-center gap-2.5"
                  >
                    <div className="glass-icon-tile w-8 h-8 rounded-lg flex items-center justify-center">
                      <Compass className="w-4 h-4 text-[#52C8F5]" />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-medium text-[#EAF4FF] leading-tight">
                        {SITE_CONTENT.brand.supportingTagline}
                      </p>
                    </div>
                  </motion.div>

                  {/* Bottom soft glass info strip inside visual frame */}
                  <div className="absolute left-3 right-3 bottom-3 glass-panel-deep rounded-xl p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                      {SITE_CONTENT.hero.focusNotes.map((note) => (
                        <div key={note.label} className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.12em] text-[#52C8F5]">
                            {note.label}
                          </p>
                          <p className="mt-1 text-xs sm:text-sm font-medium text-[#EAF4FF] truncate">
                            {note.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BEHIND SIMUL FX (ABOUT PREVIEW) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-[rgba(170,205,255,0.08)]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5">
                <GlassCard className="p-2.5 h-full">
                  <div className="relative h-full min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden">
                    <MediaFrame
                      src={SITE_CONTENT.media.aboutPortrait}
                      alt={SITE_CONTENT.media.aboutPortraitAlt}
                      fallbackTitle="SIMUL FX Studio"
                      className="w-full h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070B13]/85 via-transparent to-transparent pointer-events-none"
                    />
                    <p className="absolute bottom-3 left-3 right-3 text-[11px] text-[#91A3BA]">
                      {SITE_CONTENT.media.portraitPlaceholderNote}
                    </p>
                  </div>
                </GlassCard>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <GlassCard variant="elevated" className="p-6 sm:p-10 h-full flex flex-col justify-between">
                  <div>
                    <SectionHeading
                      kicker="Personal Brand"
                      title={SITE_CONTENT.about.heading}
                      subtitle={SITE_CONTENT.about.lead}
                    />

                    <div className="mt-8 pt-6 border-t border-[rgba(170,205,255,0.1)] grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#EAF4FF]">
                          {SITE_CONTENT.about.blocks[2].title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#91A3BA]">
                          {SITE_CONTENT.about.blocks[2].content}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#EAF4FF]">
                          {SITE_CONTENT.about.blocks[3].title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#91A3BA]">
                          {SITE_CONTENT.about.blocks[3].content}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[rgba(170,205,255,0.1)] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-xs text-[#91A3BA]">
                      <ShieldCheck className="w-4 h-4 text-[#52C8F5]" aria-hidden="true" />
                      <span>{SITE_CONTENT.brand.supportingTagline}</span>
                    </div>
                    <GlassButton to="/about" variant="secondary" size="md">
                      <span>Read Full Story</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. TRADING EXPERTISE OVERVIEW */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-[rgba(170,205,255,0.08)]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Core Disciplines"
                title={SITE_CONTENT.expertise.heading}
                subtitle={SITE_CONTENT.expertise.subtitle}
              />
              <GlassButton to="/expertise" variant="secondary" size="md">
                <span>Explore Expertise</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONTENT.expertise.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <GlassCard
                  interactive
                  className="p-6 sm:p-7 h-full flex flex-col justify-between"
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

                    <h3 className="font-display text-lg font-semibold text-[#EAF4FF]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#91A3BA]">
                      {item.summary}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[rgba(170,205,255,0.09)] text-xs text-[#91A3BA]/90">
                    {item.focus}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TRADING INSIGHTS PREVIEW */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-[rgba(170,205,255,0.08)]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Editorial Library"
                title={SITE_CONTENT.insights.heading}
                subtitle={SITE_CONTENT.insights.subtitle}
              />
              <GlassButton to="/insights" variant="secondary" size="md">
                <span>All Articles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
            </div>
          </Reveal>

          {/* Featured Article */}
          <Reveal>
            <GlassCard
              variant="elevated"
              interactive
              className="overflow-hidden mb-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 p-3">
                  <div className="rounded-xl overflow-hidden h-full min-h-[240px]">
                    <MediaFrame
                      src={featuredArticle.coverImage}
                      alt={featuredArticle.coverAlt}
                      fallbackTitle={featuredArticle.title}
                      className="w-full h-full"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#52C8F5]">
                      <span>Featured Essay</span>
                      <span aria-hidden="true" className="text-[#91A3BA]">
                        ·
                      </span>
                      <span className="text-[#91A3BA]">
                        {featuredArticle.category}
                      </span>
                      <span aria-hidden="true" className="text-[#91A3BA]">
                        ·
                      </span>
                      <span className="text-[#91A3BA]">
                        {featuredArticle.publishedDate}
                      </span>
                      <span aria-hidden="true" className="text-[#91A3BA]">
                        ·
                      </span>
                      <span className="text-[#91A3BA]">
                        {featuredArticle.readTime}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#EAF4FF] leading-tight [text-wrap:balance]">
                      <Link
                        to={`/insights/${featuredArticle.slug}`}
                        className="hover:text-[#52C8F5] transition-colors"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#91A3BA]">
                      {featuredArticle.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[rgba(170,205,255,0.1)] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#91A3BA]/85">
                      {featuredArticle.sampleLabel}
                    </span>
                    <GlassButton
                      to={`/insights/${featuredArticle.slug}`}
                      variant="primary"
                      size="sm"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          {/* Secondary Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <GlassCard
                  interactive
                  className="p-6 sm:p-7 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#91A3BA]">
                      <span className="text-[#52C8F5]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[#EAF4FF] leading-snug [text-wrap:balance]">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#52C8F5] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#91A3BA]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[rgba(170,205,255,0.09)] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#91A3BA]/80">
                      {article.sampleLabel}
                    </span>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EAF4FF] hover:text-[#52C8F5] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRADING JOURNEY TEASER */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-[rgba(170,205,255,0.08)]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <GlassCard className="p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <SectionHeading
                      kicker="Evolution & Process"
                      title={SITE_CONTENT.journey.heading}
                      subtitle={SITE_CONTENT.journey.subtitle}
                    />
                    <div className="mt-7 space-y-4">
                      {SITE_CONTENT.journey.milestones.slice(0, 2).map((m) => (
                        <div
                          key={m.id}
                          className="pb-4 border-b border-[rgba(170,205,255,0.09)] last:border-b-0 last:pb-0"
                        >
                          <p className="text-xs font-mono text-[#52C8F5]">
                            {m.phase} · {m.period}
                          </p>
                          <h3 className="mt-1 font-display text-base font-semibold text-[#EAF4FF]">
                            {m.title}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <GlassButton to="/journey" variant="secondary" size="md">
                      <span>View Trading Journey</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-xl overflow-hidden h-full min-h-[260px]">
                    <MediaFrame
                      src={SITE_CONTENT.media.journeyDesk}
                      alt={SITE_CONTENT.media.journeyDeskAlt}
                      fallbackTitle="SIMUL FX Workspace"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <FAQ />

      {/* 7. LET'S CONNECT */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-[rgba(170,205,255,0.08)]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="mb-10">
              <SectionHeading
                kicker="Official Channels"
                title={SITE_CONTENT.contact.heading}
                subtitle={SITE_CONTENT.contact.subtitle}
              />
            </div>
            <SocialLinks variant="cards" />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
