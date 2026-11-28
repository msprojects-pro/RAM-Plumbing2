import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { BrandMark } from './BrandMark';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#0B264B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Location */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27B8D5] rounded-md"
              aria-label="Back to top"
            >
              <BrandMark variant="dark" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Professional Plumbing &amp; Heating Services.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-[#F28A24] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.shortLocation}.</span>
            </p>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-xs font-bold tracking-[0.1em] uppercase text-[#27B8D5]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#27B8D5] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#27B8D5] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#27B8D5] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#27B8D5] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-bold tracking-[0.1em] uppercase text-[#27B8D5]">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2 text-sm text-slate-200">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#27B8D5] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
          <p>&copy; 2026 R.A.M Plumbing &amp; Heating Solutions. All rights reserved.</p>
          <p className="text-slate-400">
            Serving {BUSINESS_INFO.serviceArea}
          </p>
        </div>
      </div>
    </footer>
  );
}
