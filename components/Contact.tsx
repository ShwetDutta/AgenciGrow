import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { BRAND } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';

interface ContactProps {
  onOpenBooking: () => void;
}

const FOCUS_OPTIONS = [
  'Strategy & Positioning',
  'Brand Identity & Content',
  'Website & Digital Infrastructure',
  'SEO, Social & Paid Growth',
  'Integrated Growth Partnership',
] as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:'"]+@[^\s@<>()[\]\\,;:'"]+\.[^\s@<>()[\]\\,;:'"]{2,}$/;

const Contact: React.FC<ContactProps> = ({ onOpenBooking }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [focus, setFocus] = useState<string>(FOCUS_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [partialNotice, setPartialNotice] = useState('');
  const startedAtRef = useRef<number>(Date.now());
  const inFlightRef = useRef(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setFocus(FOCUS_OPTIONS[0]);
    setMessage('');
    setWebsite('');
    startedAtRef.current = Date.now();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || submitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 10) {
      setError('Please share a brief note about your project (at least 10 characters).');
      return;
    }

    setError('');
    setPartialNotice('');
    setSubmitting(true);
    inFlightRef.current = true;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: phone.trim(),
          company: company.trim(),
          focus,
          message: cleanMessage,
          website,
          startedAt: startedAtRef.current,
        }),
      });

      let data: { ok?: boolean; partial?: boolean; error?: string } = {};
      try {
        data = (await response.json()) as typeof data;
      } catch {
        data = {};
      }

      if (!response.ok || !data.ok) {
        if (data.partial) {
          setPartialNotice(
            data.error ||
              'Your enquiry reached us, however we could not send the confirmation email. You can still book a discovery call directly.'
          );
          resetForm();
          return;
        }
        setError(
          data.error ||
            `We could not send your enquiry right now. Please try again or email us directly at ${BRAND.email}.`
        );
        return;
      }

      setSubmitted(true);
      resetForm();
    } catch {
      setError(
        `Network error while sending your enquiry. Please try again or email us directly at ${BRAND.email}.`
      );
    } finally {
      setSubmitting(false);
      inFlightRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="atmo-section atmo-bg-f atmo-grain w-full text-ivory section-pad scroll-mt-16 overflow-hidden"
    >
      <div className="section-seam" aria-hidden="true" />
      <div className="editorial-container">
        <SectionHeader
          index="07"
          label="Contact"
          meta="Start a Conversation"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-7">
            <h2
              id="contact-heading"
              className="font-serif font-normal text-ivory text-[clamp(2.8rem,6.2vw,5.1rem)] leading-[0.96] tracking-[-0.025em]"
            >
              Have something <em className="italic text-secondary">worth building?</em>
            </h2>

            <p className="font-sans text-[15px] md:text-[17px] leading-[1.65] text-secondary max-w-[46ch]">
              Tell us about your business and what you want to improve. We will
              talk through your goals and suggest practical next steps.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-primary cursor-pointer"
              >
                <Calendar className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Book a discovery call</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>

              <a
                href={`mailto:${BRAND.email}`}
                className="btn-secondary"
              >
                <Mail className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Email directly</span>
              </a>
            </div>

            <div className="pt-7 border-t border-line-subtle">
              <span className="eyebrow text-muted block mb-1.5">Direct Email</span>
              <a
                href={`mailto:${BRAND.email}`}
                className="font-sans text-[15px] text-ivory hover:text-secondary transition-colors underline underline-offset-4 decoration-line"
              >
                {BRAND.email}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <div className="border border-line rounded-[2px] p-6 sm:p-8 bg-surface">
              {submitted ? (
                <div role="status" className="space-y-5 py-4">
                  <div className="inline-flex items-center gap-2.5 text-ivory">
                    <CheckCircle2 className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                    <span className="eyebrow text-ivory">Enquiry Received</span>
                  </div>
                  <h3 className="font-serif text-[2rem] leading-[1.08] text-ivory">
                    Thank you for reaching out.
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.68] text-secondary">
                    Your enquiry has been received and a confirmation email is on
                    its way to your inbox. I will review your details and follow up
                    soon.
                  </p>
                  <div className="pt-3 flex flex-col sm:flex-row gap-3">
                    <a
                      href={BRAND.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1"
                    >
                      <Calendar className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      <span>Book a discovery call</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setError('');
                        setPartialNotice('');
                      }}
                      className="btn-secondary cursor-pointer"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-line-subtle">
                    <span className="eyebrow text-ivory">Project Enquiry</span>
                    <p className="font-sans text-[12px] text-muted mt-1.5">
                      Share your requirements and we will reply directly.
                    </p>
                  </div>

                  {/* Hidden honeypot field for basic spam filtering */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="eyebrow text-[10px] text-secondary block mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={submitting}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="eyebrow text-[10px] text-secondary block mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        disabled={submitting}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="eyebrow text-[10px] text-secondary block mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        disabled={submitting}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="eyebrow text-[10px] text-secondary block mb-2"
                      >
                        Company / Brand
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        disabled={submitting}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-focus"
                      className="eyebrow text-[10px] text-secondary block mb-2"
                    >
                      Primary Focus
                    </label>
                    <select
                      id="contact-focus"
                      name="focus"
                      disabled={submitting}
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                    >
                      {FOCUS_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-surface text-ivory">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="eyebrow text-[10px] text-secondary block mb-2"
                    >
                      What are you looking to build or{' '}
                      <span className="whitespace-nowrap">improve? *</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      disabled={submitting}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] text-error leading-relaxed">
                      {error}
                    </p>
                  )}

                  {partialNotice && (
                    <p role="status" className="text-[13px] text-secondary leading-relaxed border-t border-line-subtle pt-3">
                      {partialNotice}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Sending enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send enquiry</span>
                          <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
