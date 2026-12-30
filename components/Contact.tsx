import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { BRAND } from '../data/site';
import SectionHeader from './SectionHeader';
import { EDITORIAL_EASE, Reveal } from './Reveal';
import FoldSend, { FoldSendHandle } from './FoldSend';

interface ContactProps {
  onOpenBooking: () => void;
}

const TOTAL_STEPS = 7;
const AUTO_ADVANCE_MS = 250;
const CHALLENGE_MAX_LENGTH = 300;

const FOCUS_OPTIONS = [
  'Strategy & Positioning',
  'Brand Identity & Content',
  'Website & Digital Infrastructure',
  'SEO, Social & Paid Growth',
  'Integrated Growth Partnership',
] as const;

const BUSINESS_OPTIONS = [
  'Local service business',
  'Online store',
  'Startup',
  'Personal brand',
  'Other',
] as const;

const GOAL_OPTIONS = [
  'More enquiries or bookings',
  'More sales',
  'A better website',
  'A stronger brand and social media',
  'Saving time with automation',
] as const;

const BUDGET_OPTIONS = [
  'Under ₹15,000',
  '₹15,000 to ₹30,000',
  '₹30,000 to ₹75,000',
  'Above ₹75,000',
  'Not sure yet',
] as const;

const START_OPTIONS = [
  'Right away',
  'Within a month',
  'In one to three months',
  'Just exploring',
] as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:'"]+@[^\s@<>()[\]\\,;:'"]+\.[^\s@<>()[\]\\,;:'"]{2,}$/;

interface FieldErrors {
  challenge?: string;
  name?: string;
  email?: string;
}

const Contact: React.FC<ContactProps> = ({ onOpenBooking }) => {
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Answers
  const [focus, setFocus] = useState('');
  const [business, setBusiness] = useState('');
  const [goal, setGoal] = useState('');
  const [budget, setBudget] = useState('');
  const [start, setStart] = useState('');
  const [challenge, setChallenge] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [websiteOrInstagram, setWebsiteOrInstagram] = useState('');

  // Spam honeypot & timing
  const [honeypot, setHoneypot] = useState('');
  const startedAtRef = useRef<number>(Date.now());

  // UI & submission state
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const inFlightRef = useRef(false);
  const advanceTimerRef = useRef<number | null>(null);
  const successTimerRef = useRef<number | null>(null);
  const foldSendRef = useRef<FoldSendHandle | null>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const pendingFocusRef = useRef(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      if (successTimerRef.current !== null) {
        window.clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  const setHeadingRef = (node: HTMLHeadingElement | null) => {
    questionHeadingRef.current = node;
    if (node && pendingFocusRef.current) {
      pendingFocusRef.current = false;
      requestAnimationFrame(() => {
        node.focus({ preventScroll: true });
      });
    }
  };

  const clearPendingAdvance = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  const goToStep = (nextStep: number) => {
    clearPendingAdvance();
    pendingFocusRef.current = true;
    setDirection(nextStep >= step ? 1 : -1);
    setFieldErrors({});
    setSubmitError('');
    setStep(Math.min(TOTAL_STEPS, Math.max(1, nextStep)));
  };

  const selectAndAdvance = (
    setter: (value: string) => void,
    value: string,
    nextStep: number
  ) => {
    clearPendingAdvance();
    setter(value);
    setSubmitError('');
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      pendingFocusRef.current = true;
      setDirection(1);
      setFieldErrors({});
      setStep(nextStep);
    }, AUTO_ADVANCE_MS);
  };

  const handleBack = () => {
    if (step <= 1 || submitting) return;
    goToStep(step - 1);
  };

  const validateChallenge = (): boolean => {
    const clean = challenge.trim();
    if (!clean) {
      setFieldErrors({ challenge: 'Tell us briefly what problem you want solved.' });
      return false;
    }
    setFieldErrors({});
    return true;
  };

  const handleChallengeContinue = () => {
    if (!validateChallenge()) return;
    goToStep(7);
  };

  const handleChallengeKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChallengeContinue();
    }
  };

  const buildMessage = () => {
    const lines = [
      `Business: ${business}`,
      `Main goal: ${goal}`,
      `Budget: ${budget}`,
      `Start: ${start}`,
      `Challenge: ${challenge.trim()}`,
    ];
    const cleanSite = websiteOrInstagram.trim();
    if (cleanSite) {
      lines.push(`Website or Instagram: ${cleanSite}`);
    }
    return lines.join('\n');
  };

  const validateContactFields = (): boolean => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const nextErrors: FieldErrors = {};

    if (!cleanName || cleanName.length < 2) {
      nextErrors.name = 'Enter your name.';
    }
    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setSubmitError('');
      return false;
    }

    setFieldErrors({});
    setSubmitError('');
    return true;
  };

  const sendEnquiry = async (): Promise<void> => {
    if (inFlightRef.current) return;
    const cleanName = name.trim();
    const cleanEmail = email.trim();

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
          message: buildMessage(),
          website: honeypot,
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
        if (data.partial && data.error) {
          throw new Error(data.error);
        }
        throw new Error(
          `Your enquiry was not sent. Please try again, or email ${BRAND.email}.`
        );
      }
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleSendSuccess = () => {
    if (successTimerRef.current !== null) {
      window.clearTimeout(successTimerRef.current);
    }
    successTimerRef.current = window.setTimeout(() => {
      successTimerRef.current = null;
      setSubmitted(true);
    }, prefersReducedMotion ? 150 : 950);
  };

  const handleSendError = (reason: unknown) => {
    const message =
      reason instanceof Error && reason.message
        ? reason.message
        : `Your enquiry was not sent. Please try again, or email ${BRAND.email}.`;
    setSubmitError(message);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    foldSendRef.current?.trigger();
  };

  const handleStep7KeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
      e.preventDefault();
      foldSendRef.current?.trigger();
    }
  };

  const renderOptionGroup = (
    options: readonly string[],
    selectedValue: string,
    onChoose: (value: string) => void
  ) => (
    <div className="flex flex-col gap-2.5">
      {options.map((option) => {
        const isSelected = selectedValue === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChoose(option)}
            className={`w-full text-left px-4 py-3.5 rounded-[2px] border text-[14px] leading-[1.35] transition-colors duration-[180ms] ease-editorial flex items-center justify-between gap-3 min-h-[50px] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory focus-visible:outline-offset-2 ${
              isSelected
                ? 'bg-ivory text-canvas border-ivory font-medium'
                : 'bg-surface-tertiary text-ivory border-line hover:border-ivory/50 hover:bg-surface-elevated'
            }`}
          >
            <span>{option}</span>
            <span
              aria-hidden="true"
              className={`w-4 h-4 rounded-full border shrink-0 inline-flex items-center justify-center transition-colors ${
                isSelected ? 'border-canvas bg-canvas text-ivory' : 'border-ivory/30'
              }`}
            >
              {isSelected && <Check className="w-2.5 h-2.5 stroke-[2.5]" />}
            </span>
          </button>
        );
      })}
    </div>
  );

  const stepVariants = prefersReducedMotion
    ? {
        initial: { opacity: 1, x: 0 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 1, x: 0 },
      }
    : {
        initial: (dir: number) => ({ opacity: 0, x: dir > 0 ? 14 : -14 }),
        animate: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -14 : 14 }),
      };

  const progressRatio = step / TOTAL_STEPS;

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
            <div className="border border-line rounded-[2px] p-6 sm:p-8 bg-surface min-h-[572px] flex flex-col">
              {/* Persistent card header */}
              <div className="pb-4 border-b border-line-subtle shrink-0">
                <span className="eyebrow text-ivory">Project Enquiry</span>
                <p className="font-sans text-[12px] text-muted mt-1.5">
                  A few quick questions. It takes about a minute.
                </p>
              </div>

              {submitted ? (
                <div role="status" className="flex-1 flex flex-col justify-center space-y-5 py-6">
                  <div className="inline-flex items-center gap-2.5 text-ivory">
                    <CheckCircle2 className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                    <span className="eyebrow text-ivory">Enquiry Received</span>
                  </div>
                  <p className="font-serif text-[1.9rem] leading-[1.16] text-ivory">
                    Thank you. We have your enquiry. Check your email for a confirmation, and we will get back to you soon.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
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
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex-1 flex flex-col pt-5"
                >
                  {/* Step indicator + Back button + thin progress line */}
                  <div className="shrink-0 mb-5">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span
                        className="eyebrow text-[10px] text-secondary tabular-nums"
                        aria-live="polite"
                      >
                        Step {step} of {TOTAL_STEPS}
                      </span>
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={handleBack}
                          disabled={submitting}
                          className="inline-flex items-center gap-1.5 text-[12px] text-secondary hover:text-ivory transition-colors cursor-pointer disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory focus-visible:outline-offset-2 rounded-[2px] px-1 py-0.5"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                      ) : (
                        <span className="h-[22px]" aria-hidden="true" />
                      )}
                    </div>
                    <div
                      className="w-full h-px bg-line-subtle overflow-hidden"
                      aria-hidden="true"
                    >
                      <motion.div
                        initial={false}
                        animate={{ scaleX: progressRatio }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: EDITORIAL_EASE }
                        }
                        style={{ transformOrigin: 'left center' }}
                        className="w-full h-full bg-ivory will-change-transform"
                      />
                    </div>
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
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Single active step body */}
                  <div className="flex-1 flex flex-col">
                    <AnimatePresence mode="wait" custom={direction} initial={false}>
                      <motion.div
                        key={step}
                        custom={direction}
                        variants={stepVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.22, ease: EDITORIAL_EASE }
                        }
                        className="flex-1 flex flex-col"
                      >
                        {step === 1 && (
                          <div className="space-y-4">
                            <h3
                              ref={setHeadingRef}
                              tabIndex={-1}
                              className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                            >
                              What do you need help with?
                            </h3>
                            {renderOptionGroup(FOCUS_OPTIONS, focus, (val) =>
                              selectAndAdvance(setFocus, val, 2)
                            )}
                          </div>
                        )}

                        {step === 2 && (
                          <div className="space-y-4">
                            <h3
                              ref={setHeadingRef}
                              tabIndex={-1}
                              className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                            >
                              What kind of business is it?
                            </h3>
                            {renderOptionGroup(BUSINESS_OPTIONS, business, (val) =>
                              selectAndAdvance(setBusiness, val, 3)
                            )}
                          </div>
                        )}

                        {step === 3 && (
                          <div className="space-y-4">
                            <h3
                              ref={setHeadingRef}
                              tabIndex={-1}
                              className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                            >
                              What matters most to you right now?
                            </h3>
                            {renderOptionGroup(GOAL_OPTIONS, goal, (val) =>
                              selectAndAdvance(setGoal, val, 4)
                            )}
                          </div>
                        )}

                        {step === 4 && (
                          <div className="space-y-4">
                            <div>
                              <h3
                                ref={setHeadingRef}
                                tabIndex={-1}
                                className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                              >
                                What budget do you have in mind?
                              </h3>
                              <p className="font-sans text-[12px] text-muted mt-1.5">
                                Monthly for ongoing work, total for a one time project.
                              </p>
                            </div>
                            {renderOptionGroup(BUDGET_OPTIONS, budget, (val) =>
                              selectAndAdvance(setBudget, val, 5)
                            )}
                          </div>
                        )}

                        {step === 5 && (
                          <div className="space-y-4">
                            <h3
                              ref={setHeadingRef}
                              tabIndex={-1}
                              className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                            >
                              When would you like to start?
                            </h3>
                            {renderOptionGroup(START_OPTIONS, start, (val) =>
                              selectAndAdvance(setStart, val, 6)
                            )}
                          </div>
                        )}

                        {step === 6 && (
                          <div className="flex-1 flex flex-col justify-between gap-5">
                            <div className="space-y-4">
                              <h3
                                ref={setHeadingRef}
                                tabIndex={-1}
                                className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                              >
                                What is the biggest problem you want solved?
                              </h3>
                              <div>
                                <label
                                  htmlFor="contact-challenge"
                                  className="sr-only"
                                >
                                  What is the biggest problem you want solved?
                                </label>
                                <textarea
                                  id="contact-challenge"
                                  name="challenge"
                                  rows={5}
                                  required
                                  maxLength={CHALLENGE_MAX_LENGTH}
                                  value={challenge}
                                  onChange={(e) => {
                                    setChallenge(e.target.value);
                                    if (fieldErrors.challenge) setFieldErrors({});
                                  }}
                                  onKeyDown={handleChallengeKeyDown}
                                  placeholder="For example, people visit our page but rarely call."
                                  aria-invalid={Boolean(fieldErrors.challenge)}
                                  aria-describedby={
                                    fieldErrors.challenge ? 'contact-challenge-error' : undefined
                                  }
                                  className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-3 text-[14px] leading-[1.6] text-ivory placeholder:text-muted/80 focus:border-ivory focus:outline-none transition-colors resize-none"
                                />
                                <div className="flex items-start justify-between gap-3 mt-2">
                                  {fieldErrors.challenge ? (
                                    <p
                                      id="contact-challenge-error"
                                      role="alert"
                                      className="text-[12px] text-error"
                                    >
                                      {fieldErrors.challenge}
                                    </p>
                                  ) : (
                                    <span className="text-[11px] text-muted">
                                      Press Enter to continue. Shift and Enter for a new line.
                                    </span>
                                  )}
                                  <span className="text-[11px] text-muted tabular-nums shrink-0">
                                    {challenge.length} / {CHALLENGE_MAX_LENGTH}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={handleChallengeContinue}
                              className="btn-primary w-full cursor-pointer"
                            >
                              <span>Continue</span>
                              <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                            </button>
                          </div>
                        )}

                        {step === 7 && (
                          <div
                            className="flex-1 flex flex-col justify-between gap-5"
                            onKeyDown={handleStep7KeyDown}
                          >
                            <div className="space-y-4">
                              <h3
                                ref={setHeadingRef}
                                tabIndex={-1}
                                className="font-serif text-[1.85rem] leading-[1.12] text-ivory focus:outline-none"
                              >
                                Where can we reach you?
                              </h3>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <div>
                                  <label
                                    htmlFor="contact-name"
                                    className="eyebrow text-[10px] text-secondary block mb-1.5"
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
                                    onChange={(e) => {
                                      setName(e.target.value);
                                      if (fieldErrors.name) {
                                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                                      }
                                    }}
                                    aria-invalid={Boolean(fieldErrors.name)}
                                    aria-describedby={
                                      fieldErrors.name ? 'contact-name-error' : undefined
                                    }
                                    className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                                  />
                                  {fieldErrors.name && (
                                    <p
                                      id="contact-name-error"
                                      role="alert"
                                      className="text-[12px] text-error mt-1"
                                    >
                                      {fieldErrors.name}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  <label
                                    htmlFor="contact-email"
                                    className="eyebrow text-[10px] text-secondary block mb-1.5"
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
                                    onChange={(e) => {
                                      setEmail(e.target.value);
                                      if (fieldErrors.email) {
                                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                                      }
                                    }}
                                    aria-invalid={Boolean(fieldErrors.email)}
                                    aria-describedby={
                                      fieldErrors.email ? 'contact-email-error' : undefined
                                    }
                                    className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                                  />
                                  {fieldErrors.email && (
                                    <p
                                      id="contact-email-error"
                                      role="alert"
                                      className="text-[12px] text-error mt-1"
                                    >
                                      {fieldErrors.email}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <div>
                                  <label
                                    htmlFor="contact-phone"
                                    className="eyebrow text-[10px] text-secondary block mb-1.5"
                                  >
                                    Phone number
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
                                    className="eyebrow text-[10px] text-secondary block mb-1.5"
                                  >
                                    Company or brand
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
                                  htmlFor="contact-site"
                                  className="eyebrow text-[10px] text-secondary block mb-1.5"
                                >
                                  Website or Instagram
                                </label>
                                <input
                                  id="contact-site"
                                  name="websiteOrInstagram"
                                  type="text"
                                  autoComplete="url"
                                  disabled={submitting}
                                  value={websiteOrInstagram}
                                  onChange={(e) => setWebsiteOrInstagram(e.target.value)}
                                  className="w-full bg-surface-tertiary border border-line rounded-[2px] px-3.5 py-2.5 text-[14px] text-ivory focus:border-ivory focus:outline-none transition-colors disabled:opacity-60 min-h-[44px]"
                                />
                              </div>

                              {submitError && (
                                <p role="alert" className="text-[13px] text-error leading-relaxed">
                                  {submitError}
                                </p>
                              )}
                            </div>

                            <FoldSend
                              ref={foldSendRef}
                              beforeSend={validateContactFields}
                              onSend={sendEnquiry}
                              onSuccess={handleSendSuccess}
                              onError={handleSendError}
                              onPendingChange={setSubmitting}
                              label="Send enquiry"
                              pendingLabel="Sending"
                              successLabel="Sent"
                              retryLabel="Try again"
                              background="#F2F0EA"
                              color="#171716"
                              successColor="#1F6B4E"
                              errorColor="#9E2A2B"
                              width="100%"
                              height={48}
                              radius={2}
                              foldDuration={480}
                              flightDuration={570}
                              resetDelay={1700}
                            />
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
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
