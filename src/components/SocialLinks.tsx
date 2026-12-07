import { ArrowUpRight, MessageCircle, Send } from 'lucide-react';
import { SITE_CONTENT, type SocialPlatform } from '../data/siteContent';

function PlatformIcon({ id }: { id: SocialPlatform['id'] }) {
  if (id === 'whatsapp') {
    return <MessageCircle className="w-5 h-5 text-[#52C8F5]" aria-hidden="true" />;
  }
  if (id === 'telegram') {
    return <Send className="w-5 h-5 text-[#52C8F5]" aria-hidden="true" />;
  }
  return (
    <svg
      className="w-5 h-5 text-[#52C8F5]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

interface SocialLinksProps {
  variant?: 'cards' | 'compact';
}

export function SocialLinks({ variant = 'cards' }: SocialLinksProps) {
  const { platforms } = SITE_CONTENT.contact;

  if (variant === 'compact') {
    return (
      <div className="flex flex-wrap items-center gap-3">
        {platforms.map((platform) => (
          <a
            key={platform.id}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${platform.name} — ${platform.ctaLabel}`}
            className="glass-btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 min-h-[44px] text-xs font-medium text-[#EAF4FF] hover:text-[#52C8F5]"
          >
            <PlatformIcon id={platform.id} />
            <span className="whitespace-nowrap shrink-0">{platform.name}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {platforms.map((platform) => (
        <a
          key={platform.id}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group glass-card glass-card-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[220px] hover:-translate-y-1"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="glass-icon-tile w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <PlatformIcon id={platform.id} />
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#91A3BA] group-hover:text-[#52C8F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#EAF4FF]">
              {platform.name}
            </h3>
            <p className="mt-1 text-xs font-mono text-[#52C8F5]/90">
              {platform.handle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#91A3BA]">
              {platform.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[rgba(170,205,255,0.1)] flex items-center justify-between text-sm font-semibold text-[#EAF4FF] group-hover:text-[#52C8F5] transition-colors">
            <span className="whitespace-nowrap">{platform.ctaLabel}</span>
            <span aria-hidden="true" className="text-xs text-[#91A3BA] group-hover:text-[#52C8F5]">
              Open
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
