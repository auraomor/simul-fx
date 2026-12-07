import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageTransition } from '../components/PageTransition';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { MediaFrame } from '../components/MediaFrame';

export function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const articles = SITE_CONTENT.insights.articles;
  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const article = currentIndex >= 0 ? articles[currentIndex] : undefined;

  usePageTitle(
    article
      ? `${article.title} — SIMUL FX Insights`
      : 'Article Not Found — SIMUL FX',
    article?.summary
  );

  if (!article) {
    return (
      <PageTransition>
        <section className="pt-16 pb-24 px-4 sm:px-6">
          <div className="max-w-[760px] mx-auto">
            <GlassCard variant="elevated" className="p-8 sm:p-12 text-center">
              <p className="text-xs uppercase tracking-[0.16em] text-[#52C8F5]">
                Trading Insights
              </p>
              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#EAF4FF]">
                Article Not Found
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#91A3BA]">
                The requested article could not be located in the current insights library.
              </p>
              <div className="mt-7 flex justify-center">
                <GlassButton to="/insights" variant="primary" size="md">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Return to Insights</span>
                </GlassButton>
              </div>
            </GlassCard>
          </div>
        </section>
      </PageTransition>
    );
  }

  const nextArticle = articles[(currentIndex + 1) % articles.length];

  return (
    <PageTransition>
      <article className="pt-10 sm:pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-[920px] mx-auto">
          {/* Back Breadcrumb */}
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#91A3BA] hover:text-[#52C8F5] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Trading Insights</span>
          </Link>

          {/* Header */}
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#91A3BA]">
              <span className="text-[#52C8F5] font-medium">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.sampleLabel}</span>
            </div>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-[#EAF4FF] leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.875rem, 3.8vw, 3rem)' }}
            >
              {article.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#91A3BA] max-w-3xl">
              {article.summary}
            </p>
          </header>

          {/* Cover Image */}
          <GlassCard className="mt-8 p-2.5 sm:p-3">
            <div className="rounded-xl overflow-hidden aspect-[16/9]">
              <MediaFrame
                src={article.coverImage}
                alt={article.coverAlt}
                fallbackTitle={article.title}
                eager
                className="w-full h-full"
              />
            </div>
          </GlassCard>

          {/* Key Takeaways + Body */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <GlassCard variant="elevated" className="p-6">
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#52C8F5]">
                  Key Takeaways
                </h2>
                <ul className="mt-4 space-y-3.5">
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#EAF4FF]/90"
                    >
                      <Check
                        className="w-4 h-4 text-[#52C8F5] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </aside>

            <div className="lg:col-span-8 space-y-8">
              {article.body.map((section) => (
                <GlassCard key={section.heading} className="p-6 sm:p-8">
                  <h2 className="font-display text-xl font-semibold text-[#EAF4FF]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-[1.7] text-[#91A3BA] max-w-[68ch]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Next Article Navigation */}
          {nextArticle && nextArticle.slug !== article.slug && (
            <GlassCard
              variant="elevated"
              className="mt-12 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#52C8F5]">
                  Continue Reading
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#EAF4FF]">
                  {nextArticle.title}
                </h3>
              </div>
              <GlassButton
                to={`/insights/${nextArticle.slug}`}
                variant="primary"
                size="md"
              >
                <span>Next Essay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
            </GlassCard>
          )}
        </div>
      </article>
    </PageTransition>
  );
}
