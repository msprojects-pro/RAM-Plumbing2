import { useState } from 'react';
import {
  ArrowUpRight,
  Bath,
  Droplets,
  Flame,
  Thermometer,
  Waves,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/business';

interface ServicesSectionProps {
  onSelectService: (serviceValue: string) => void;
}

function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={className} aria-hidden="true" />;
    case 'bath':
      return <Bath className={className} aria-hidden="true" />;
    case 'waves':
      return <Waves className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
  }
}

function TechnicalGraphic({ service }: { service: ServiceItem }) {
  const isPowerFlush = service.id === 'power-flushing';

  return (
    <div className="relative w-full h-full bg-[#EAF1F8] flex items-center justify-center overflow-hidden">
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 w-full h-full text-[#103568]/[0.06]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${service.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${service.id})`} />
      </svg>

      {/* Clean technical schematic illustration */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        {isPowerFlush ? (
          <svg
            width="136"
            height="88"
            viewBox="0 0 136 88"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mb-2"
          >
            <rect
              x="16"
              y="18"
              width="104"
              height="52"
              rx="6"
              stroke="#103568"
              strokeWidth="2"
              fill="#FFFFFF"
            />
            <path
              d="M28 44C36 34 44 34 52 44C60 54 68 54 76 44C84 34 92 34 100 44L108 44"
              stroke="#1479C9"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M28 56C36 48 44 48 52 56C60 64 68 64 76 56C84 48 92 48 100 56"
              stroke="#27B8D5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="32" cy="29" r="3" fill="#F28A24" />
            <circle cx="104" cy="29" r="3" fill="#1479C9" />
            <path
              d="M101 38L108 44L101 50"
              stroke="#1479C9"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="136"
            height="88"
            viewBox="0 0 136 88"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mb-2"
          >
            <path
              d="M18 58H58V28H118"
              stroke="#103568"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 66H66V36H118"
              stroke="#27B8D5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="47"
              y="34"
              width="30"
              height="20"
              rx="4"
              fill="#FFFFFF"
              stroke="#1479C9"
              strokeWidth="2"
            />
            <circle cx="62" cy="44" r="4" fill="#F28A24" />
            <rect
              x="92"
              y="22"
              width="12"
              height="18"
              rx="2"
              fill="#1479C9"
            />
          </svg>
        )}
        <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#103568]/70">
          {isPowerFlush ? 'Circulation & Flush' : 'Pipework & Diagnostics'}
        </span>
      </div>
    </div>
  );
}

function ServiceCard({
  service,
  index,
  onSelectService,
}: {
  service: ServiceItem;
  index: number;
  onSelectService: (serviceValue: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="group bg-white border border-slate-200/90 hover:border-[#1479C9]/45 rounded-lg overflow-hidden flex flex-col transition-colors duration-200 shadow-[0_1px_2px_rgba(16,53,104,0.04)] hover:shadow-[0_12px_28px_-12px_rgba(16,53,104,0.14)]"
    >
      {/* Visual Header Slot */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F6FA] border-b border-slate-100">
        {service.imageSrc && !imgError ? (
          <img
            src={service.imageSrc}
            alt={service.imageAlt || service.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <TechnicalGraphic service={service} />
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-display text-xs font-bold tracking-[0.08em] text-[#1479C9] tabular-nums">
              {service.number}.
            </span>
            <span className="w-8 h-8 rounded-md bg-[#F2F6FA] text-[#1479C9] group-hover:bg-[#1479C9] group-hover:text-white inline-flex items-center justify-center transition-colors duration-150">
              <ServiceIcon name={service.iconName} className="w-4 h-4" />
            </span>
          </div>

          <h3 className="font-display text-lg font-bold text-[#103568] leading-snug mb-2">
            {service.title}
          </h3>

          <p className="text-[15px] leading-relaxed text-slate-600">
            {service.description}
          </p>
        </div>

        <div className="pt-5 mt-5 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onSelectService(service.enquiryValue)}
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] uppercase text-[#103568] hover:text-[#1479C9] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479C9] rounded-sm cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[#F28A24] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-[#F2F6FA] py-16 sm:py-20 lg:py-24 border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-14"
        >
          <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#1479C9] mb-3">
            Our Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#103568] text-balance mb-3.5">
            Complete Plumbing &amp; Heating Services.
          </h2>
          <p className="text-base sm:text-[17px] leading-relaxed text-slate-600">
            Professional solutions for your plumbing, heating and bathroom
            requirements.
          </p>
        </motion.div>

        {/* Six Service Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
