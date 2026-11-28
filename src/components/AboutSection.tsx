import { useState } from 'react';
import { Building2, Clock, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import aboutInstallationImg from '../assets/images/about_plumbing_installation_1795887825431.jpg';
import { BUSINESS_INFO } from '../data/business';

const ABOUT_IMAGE_SRC = aboutInstallationImg;

const KEY_FEATURES = [
  {
    title: '24/7 Emergency Call-outs',
    detail: 'Prompt assistance available day and night for urgent plumbing and heating issues.',
    icon: Clock,
    accent: 'orange' as const,
  },
  {
    title: 'Domestic & Commercial Services',
    detail: 'Dependable plumbing and heating solutions for private homes and commercial premises.',
    icon: Building2,
    accent: 'blue' as const,
  },
  {
    title: 'Belfast & Surrounding Areas',
    detail: 'Based in Newtownabbey, serving customers across Belfast and nearby areas.',
    icon: MapPin,
    accent: 'blue' as const,
  },
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Side: Installation Photography */}
          <div className="lg:col-span-6 flex">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[480px] rounded-lg overflow-hidden border border-slate-200/80 bg-[#F2F6FA]"
            >
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE_SRC}
                  alt="Professionally finished modern condensing boiler and neatly clipped copper heating pipework installation in a utility room"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2F6FA] to-[#E2ECF7]">
                  <span className="font-display font-bold text-lg text-[#103568]">
                    Precision Boiler &amp; Pipework Installations
                  </span>
                  <span className="text-sm text-slate-600 mt-1">
                    Newtownabbey, Belfast
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Side: Editorial Content & 3 Key Features */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#1479C9] mb-3">
                About R.A.M
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#103568] text-balance leading-[1.15] mb-5">
                Reliable Plumbing. Quality Heating Solutions.
              </h2>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 mb-8">
                R.A.M Plumbing &amp; Heating Solutions provides plumbing and
                heating services across Belfast and surrounding areas. From
                general plumbing repairs and heating solutions to boiler
                installations and bathroom improvements, the focus is on
                delivering reliable services for domestic and commercial
                customers.
              </p>

              {/* Three Key Features */}
              <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80 mb-8">
                {KEY_FEATURES.map((feature) => {
                  const IconComponent = feature.icon;
                  const isOrange = feature.accent === 'orange';

                  return (
                    <div
                      key={feature.title}
                      className="py-4 flex items-start gap-4"
                    >
                      <div
                        className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${
                          isOrange
                            ? 'bg-[#FFF7ED] text-[#F28A24] border border-[#F28A24]/25'
                            : 'bg-[#F2F6FA] text-[#1479C9] border border-[#1479C9]/15'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#103568] mb-0.5 flex items-center gap-2">
                          <span>{feature.title}</span>
                          {isOrange && (
                            <span className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#F28A24]">
                              · 24/7
                            </span>
                          )}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {feature.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold tracking-[0.06em] uppercase text-white bg-[#103568] hover:bg-[#1479C9] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479C9]"
                >
                  <Phone className="w-4 h-4 text-[#F28A24]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href="#contact"
                  className="text-sm font-semibold text-[#1479C9] hover:text-[#103568] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap"
                >
                  Send an enquiry online
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
