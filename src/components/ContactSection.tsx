import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, ENQUIRY_SERVICES } from '../data/business';

/**
 * Web3Forms Configuration
 * Replace the placeholder below with your Web3Forms public access key from https://web3forms.com/
 */
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY_HERE';

interface ContactSectionProps {
  selectedService: string;
}

interface FormFields {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [fields, setFields] = useState<FormFields>({
    fullName: '',
    phone: '',
    email: '',
    service: selectedService || ENQUIRY_SERVICES[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    if (selectedService) {
      setFields((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fields.fullName.trim() || fields.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = fields.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid UK or international phone number.';
    }
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!fields.service.trim()) {
      nextErrors.service = 'Please select the service you require.';
    }
    if (!fields.message.trim() || fields.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief description of your enquiry (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedbackMessage('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedbackMessage('Please check the highlighted fields below and try again.');
      return;
    }

    setStatus('submitting');

    // Handle clearly marked Web3Forms placeholder cleanly for live preview/demo vs production key
    if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      await new Promise((resolve) => setTimeout(resolve, 450));
      setStatus('success');
      setFeedbackMessage(
        'Enquiry details validated. Replace the placeholder Web3Forms access key to enable live inbox delivery, or contact Ross directly by phone or WhatsApp.'
      );
      setFields({
        fullName: '',
        phone: '',
        email: '',
        service: ENQUIRY_SERVICES[0],
        message: '',
      });
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Enquiry: ${fields.service} — ${fields.fullName}`,
          from_name: 'R.A.M Plumbing & Heating Website',
          name: fields.fullName.trim(),
          phone: fields.phone.trim(),
          email: fields.email.trim(),
          service: fields.service,
          message: fields.message.trim(),
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && data.success) {
        setStatus('success');
        setFeedbackMessage(
          'Thank you — your enquiry has been sent. We will get back to you as soon as possible.'
        );
        setFields({
          fullName: '',
          phone: '',
          email: '',
          service: ENQUIRY_SERVICES[0],
          message: '',
        });
      } else {
        setStatus('error');
        setFeedbackMessage(
          data.message || 'Unable to submit enquiry right now. Please call +44 7375 946644.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending enquiry. Please call +44 7375 946644 or message on WhatsApp.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#103568] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Emergency Call-Out Info & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-md bg-[#F28A24]/15 border border-[#F28A24]/50 mb-6">
              <Clock className="w-4 h-4 text-[#F28A24] shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.08em] uppercase text-white whitespace-nowrap">
                Available 24/7 for Emergency Call-Outs
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance mb-4">
              Need A Plumber? Let&apos;s Talk.
            </h2>

            <p className="text-base sm:text-[17px] leading-relaxed text-slate-200 mb-8 max-w-lg">
              Whether you need help with a plumbing repair, boiler installation
              or heating solution, get in touch with R.A.M Plumbing &amp;
              Heating Solutions.
            </p>

            {/* Contact Details */}
            <div className="space-y-4 mb-9 border-t border-white/15 pt-7">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-start gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-md bg-white/10 group-hover:bg-[#1479C9] text-[#27B8D5] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors duration-150">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#27B8D5]">
                    Phone
                  </span>
                  <span className="text-base font-semibold text-white group-hover:text-[#27B8D5] transition-colors tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-start gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-md bg-white/10 group-hover:bg-[#1479C9] text-[#27B8D5] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors duration-150">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#27B8D5]">
                    Email
                  </span>
                  <span className="text-base font-semibold text-white group-hover:text-[#27B8D5] transition-colors break-all">
                    {BUSINESS_INFO.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-md bg-white/10 text-[#F28A24] inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#27B8D5]">
                    Location
                  </span>
                  <span className="text-base font-medium text-slate-100">
                    {BUSINESS_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Prominent Contact Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-[0.06em] uppercase text-white bg-[#F28A24] hover:bg-[#d97716] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-[0.06em] uppercase text-white bg-[#1479C9] hover:bg-[#27B8D5] hover:text-[#103568] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-[0.06em] uppercase text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white text-[#103568] rounded-lg p-6 sm:p-8 lg:p-10 shadow-xl"
          >
            <h3 className="font-display text-2xl font-bold text-[#103568] mb-1.5">
              Request a Callback or Quote
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Complete the form below and Ross will respond promptly.
            </p>

            {feedbackMessage && (
              <div
                role="alert"
                className={`mb-6 p-4 rounded-md border flex items-start gap-3 text-sm ${
                  status === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{feedbackMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold tracking-[0.04em] uppercase text-[#103568] mb-1.5"
                  >
                    Full Name <span className="text-[#F28A24]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fields.fullName}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, fullName: e.target.value }));
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    placeholder="John Smith"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#103568] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1479C9]/25 focus:border-[#1479C9] transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 font-medium">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold tracking-[0.04em] uppercase text-[#103568] mb-1.5"
                  >
                    Phone Number <span className="text-[#F28A24]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={fields.phone}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, phone: e.target.value }));
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="+44 7375 000000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#103568] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1479C9]/25 focus:border-[#1479C9] transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600 font-medium">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold tracking-[0.04em] uppercase text-[#103568] mb-1.5"
                  >
                    Email Address <span className="text-[#F28A24]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={fields.email}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, email: e.target.value }));
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.co.uk"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#103568] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1479C9]/25 focus:border-[#1479C9] transition-colors ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 font-medium">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-bold tracking-[0.04em] uppercase text-[#103568] mb-1.5"
                  >
                    Service Required <span className="text-[#F28A24]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={fields.service}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, service: e.target.value }));
                      if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#103568] focus:outline-none focus:ring-2 focus:ring-[#1479C9]/25 focus:border-[#1479C9] transition-colors ${
                      errors.service ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    {ENQUIRY_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-600 font-medium">{errors.service}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold tracking-[0.04em] uppercase text-[#103568] mb-1.5"
                >
                  Message <span className="text-[#F28A24]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={fields.message}
                  onChange={(e) => {
                    setFields((p) => ({ ...p, message: e.target.value }));
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell us about your plumbing or heating requirements, property location, and preferred timeframe..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#103568] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1479C9]/25 focus:border-[#1479C9] transition-colors resize-y ${
                    errors.message ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 font-medium">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-bold tracking-[0.06em] uppercase text-white bg-[#1479C9] hover:bg-[#103568] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479C9]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
