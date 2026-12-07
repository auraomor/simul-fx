import { Link } from 'react-router-dom';
import { SITE_CONTENT } from '../data/siteContent';
import { SocialLinks } from './SocialLinks';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'Insights', to: '/insights' },
  { label: 'Journey', to: '/journey' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-[rgba(170,205,255,0.1)] bg-[#070B13]/90 backdrop-blur-xl">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[rgba(170,205,255,0.1)]">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-[0.06em] text-[#EAF4FF] inline-flex items-center"
            >
              <span>{SITE_CONTENT.brand.wordmarkPrimary}</span>
              <span className="text-[#52C8F5] ml-1.5">
                {SITE_CONTENT.brand.wordmarkAccent}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#91A3BA] max-w-md">
              {SITE_CONTENT.brand.shortDescription}
            </p>
            <div className="mt-6">
              <SocialLinks variant="compact" />
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EAF4FF] mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#91A3BA] hover:text-[#52C8F5] transition-colors inline-block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Risk Disclaimer */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EAF4FF] mb-4">
              Risk Disclosure
            </h3>
            <p className="text-xs leading-relaxed text-[#91A3BA]">
              {SITE_CONTENT.brand.riskDisclaimer}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#91A3BA]">
          <p>
            &copy; {currentYear} {SITE_CONTENT.brand.copyrightName}. All rights reserved.
          </p>
          <p className="text-[#91A3BA]/80">
            {SITE_CONTENT.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
