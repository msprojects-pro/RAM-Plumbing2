import { useState } from 'react';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import heroBathroomImg from '../assets/images/hero_modern_bathroom_1795887824632.jpg';
import { BUSINESS_INFO } from '../data/business';

const HERO_IMAGE_SRC = heroBathroomImg;

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition & Emergency Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.12em] uppercase text-[#1479C9] mb-4">
                Professional Plumbing &amp; Heating Services
              </p>

              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#103568] text-balance mb-5">
                Plumbing &amp; Heating{' '}
                <span className="text-[#1479C9]">Solutions You Can Trust.</span>
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl mb-7">
                From general plumbing repairs and boiler installations to complete
                bathroom solutions, R.A.M Plumbing &amp; Heating Solutions provides
                domestic and commercial services across Belfast and surrounding
                areas.
              </p>

              {/* Emergency Service Marker */}
              <div className="mb-7">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-md bg-[#FFF7ED] border border-[#F28A24]/35 text-[#103568]">
                  <Clock className="w-4 h-4 text-[#F28A24] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-[0.08em] uppercase whitespace-nowrap">
                    24/7 Emergency Call-Outs
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-7">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold tracking-[0.04em] uppercase text-white bg-[#1479C9] hover:bg-[#103568] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479C9]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold tracking-[0.04em] uppercase text-[#103568] bg-white hover:bg-[#F2F6FA] border border-[#103568]/25 hover:border-[#1479C9] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479C9]"
                >
                  <MessageCircle className="w-4 h-4 text-[#27B8D5] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </motion.a>
              </div>

              {/* Supporting Statement (clean unboxed metadata with typographic separator) */}
              <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600">
                <span className="text-[#103568]">Domestic &amp; Commercial</span>
                <span className="text-[#F28A24] font-bold" aria-hidden="true">
                  ·
                </span>
                <span>Belfast &amp; Surrounding Areas</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: High-Quality Real Bathroom Photography */}
          <div className="lg:col-span-6 flex">
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[490px] rounded-lg overflow-hidden border border-slate-200/80 bg-[#F2F6FA]"
            >
              {!imgError ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Modern luxury bathroom featuring a frameless glass walk-in shower enclosure, dark navy and oak floating vanity unit, contemporary chrome mixer tap, and recessed LED lighting"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2F6FA] to-[#E3EDF7]">
                  <span className="font-display font-bold text-lg text-[#103568]">
                    R.A.M Plumbing &amp; Heating Solutions
                  </span>
                  <span className="text-sm text-slate-600 mt-1">
                    Contemporary Bathroom &amp; Heating Installations
                  </span>
                </div>
              )}

              {/* Subtle bottom edge contrast bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#103568] via-[#1479C9] to-[#27B8D5]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
