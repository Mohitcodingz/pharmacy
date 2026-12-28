import { Mail, MapPin, Phone } from 'lucide-react';
import { getEmailUrl, getPhoneUrl, pharmacyConfig } from '../data/pharmacyConfig';
import { BrandLogo } from './BrandLogo';

function SocialIcon({ platform }: { platform: 'facebook' | 'instagram' | 'linkedin' }) {
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3z" />
      </svg>
    );
  }
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6.6 8.5A1.9 1.9 0 1 0 6.6 4.7a1.9 1.9 0 0 0 0 3.8zM5 19.5h3.2V10H5v9.5zm5.2-9.5v9.5h3.2v-5c0-1.3.7-2.2 1.9-2.2 1.1 0 1.6.8 1.6 2.2v5H20v-5.8c0-2.8-1.5-4.1-3.6-4.1-1.6 0-2.6.9-3 1.7V10h-3.2z" />
    </svg>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-[#071529] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {pharmacyConfig.footerDescription}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {pharmacyConfig.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-teal-400/50 hover:bg-teal-500/15 hover:text-teal-200"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] text-slate-500">
              Social icons link to placeholders — update with live URLs.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {pharmacyConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#pharmacy-info"
                  className="text-slate-400 transition-colors hover:text-teal-300"
                >
                  Pharmacy Information
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-slate-400 transition-colors hover:text-teal-300"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span className="text-slate-300">{pharmacyConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <a
                  href={getPhoneUrl()}
                  className="tabular-nums text-slate-300 transition-colors hover:text-teal-300"
                >
                  {pharmacyConfig.phoneDisplay}
                </a>
              </li>
              {pharmacyConfig.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <a
                    href={getEmailUrl()}
                    className="break-all text-slate-300 transition-colors hover:text-teal-300"
                  >
                    {pharmacyConfig.email}
                  </a>
                </li>
              )}
            </ul>

            {pharmacyConfig.isDemoMode && (
              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-slate-400">
                <strong className="font-semibold text-teal-200">Demo Notice:</strong> All business
                details, testimonials, licence placeholders, and pharmacist fields shown on this site
                are fictional and intended strictly for demonstration purposes.
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {pharmacyConfig.businessName}. All rights reserved.
          </p>
          <p>
            {pharmacyConfig.establishedNote}
            {pharmacyConfig.isDemoMode ? ' • Demo Template' : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
