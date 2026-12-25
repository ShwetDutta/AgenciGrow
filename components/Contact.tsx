import React, { useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy, Mail } from 'lucide-react';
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

const Contact: React.FC<ContactProps> = ({ onOpenBooking }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [focus, setFocus] = useState<string>(FOCUS_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [prepared, setPrepared] = useState(false);

  const buildSummary = () =>
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      company.trim() ? `Company / Brand: ${company.trim()}` : null,
      `Focus Area: ${focus}`,
      '',
      'Project Details:',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please include your name, email address and a brief note about your project.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setPrepared(true);

    const subject = encodeURIComponent(
      `AgenciGrow Enquiry — ${company.trim() || name.trim()} (${focus})`
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    const text = buildSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setError('Could not copy automatically — please email us directly.');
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
          index="06"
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
              Tell us about your business, what you are building and where you want
              to take it. We are happy to discuss goals, challenges and practical
              next steps—without pressure or sales scripts.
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
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-line rounded-[2px] p-6 sm:p-8 bg-surface space-y-5"
            >
              <div className="pb-4 border-b border-line-subtle">
                <span className="eyebrow text-ivory">Project Enquiry</span>
                <p className="font-sans text-[12px] text-muted mt-1.5">
                  Prepares a pre-filled email draft directly to {BRAND.email}.
                </p>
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
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory placeholder:text-muted focus:border-ivory focus:outline-none transition-colors min-h-[44px]"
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
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory placeholder:text-muted focus:border-ivory focus:outline-none transition-colors min-h-[44px]"
                  />
                </div>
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
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory placeholder:text-muted focus:border-ivory focus:outline-none transition-colors min-h-[44px]"
                />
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
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors min-h-[44px]"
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
                  What are you looking to build or improve? *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context on your business, goals and timeline."
                  className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory placeholder:text-muted focus:border-ivory focus:outline-none transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-error">
                  {error}
                </p>
              )}

              {prepared && !error && (
                <p role="status" className="text-[13px] text-success">
                  Email draft opened in your mail client. If it did not open, copy the
                  summary below and send it to {BRAND.email}.
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="btn-primary flex-1 cursor-pointer"
                >
                  <span>Prepare email enquiry</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!name.trim() && !message.trim()}
                  className="btn-secondary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Copy enquiry summary"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
