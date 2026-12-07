import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { SectionHeading } from '../components/SectionHeading';
import { MediaFrame } from '../components/MediaFrame';

export function Insights() {
  usePageTitle(
    'Trading Insights — SIMUL FX | Educational Perspectives',
    'Read editable sample educational essays from SIMUL FX covering risk management, market structure, and trading discipline.'
  );

  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(SITE_CONTENT.insights.articles.map((a) => a.category))
    );
    return ['All', ...unique];
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'All') return SITE_CONTENT.insights.articles;
    return SITE_CONTENT.insights.articles.filter(
      (a) => a.category === activeCategory
    );
  }, [activeCategory]);

  const featuredArticle =
    filteredArticles.find((a) => a.featured) ?? filteredArticles[0];
  const remainingArticles = filteredArticles.filter(
    (a) => a.slug !== featuredArticle?.slug
  );

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              as="h1"
              kicker="Educational Library"
              title={SITE_CONTENT.insights.heading}
              subtitle={SITE_CONTENT.insights.subtitle}
            />

            {/* Interactive Segmented Category Filter */}
            <div
              role="group"
              aria-label="Filter insights by topic"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 glass-panel-deep rounded-xl self-start lg:self-auto"
            >
              {categories.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                      selected
                        ? 'bg-[#2563EB] text-[#EAF4FF] shadow-sm'
                        : 'text-[#91A3BA] hover:text-[#EAF4FF] hover:bg-white/5'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured / Lead Article */}
          {featuredArticle && (
            <Reveal className="mt-10">
              <GlassCard variant="elevated" interactive className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 p-3">
                    <div className="rounded-xl overflow-hidden h-full min-h-[250px]">
                      <MediaFrame
                        src={featuredArticle.coverImage}
                        alt={featuredArticle.coverAlt}
                        fallbackTitle={featuredArticle.title}
                        eager
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#91A3BA]">
                        <span className="text-[#52C8F5] font-medium">
                          {featuredArticle.featured ? 'Featured Essay' : 'Article'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.readTime}</span>
                      </div>

                      <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#EAF4FF] leading-tight [text-wrap:balance]">
                        <Link
                          to={`/insights/${featuredArticle.slug}`}
                          className="hover:text-[#52C8F5] transition-colors"
                        >
                          {featuredArticle.title}
                        </Link>
                      </h2>

                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#91A3BA]">
                        {featuredArticle.summary}
                      </p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[rgba(170,205,255,0.1)] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#91A3BA]">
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
          )}

          {/* Article Grid */}
          {remainingArticles.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {remainingArticles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.05}>
                  <GlassCard
                    interactive
                    className="overflow-hidden h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="p-3 pb-0">
                        <div className="rounded-xl overflow-hidden aspect-[16/10]">
                          <MediaFrame
                            src={article.coverImage}
                            alt={article.coverAlt}
                            fallbackTitle={article.title}
                            className="w-full h-full"
                          />
                        </div>
                      </div>
                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#91A3BA]">
                          <span className="text-[#52C8F5] font-medium">
                            {article.category}
                          </span>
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
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[rgba(170,205,255,0.09)] flex items-center justify-between gap-3">
                      <span className="text-xs text-[#91A3BA]/85">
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
          )}
        </div>
      </section>
    </PageTransition>
  );
}
