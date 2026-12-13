import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, ArrowUpRight, CheckCircle2, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_OWNER, SKILL_DOORS } from '../data/portfolioData';
import { createGmailComposeUrl } from '../utils/contactEmail';

const TOPICS = [
  'Web Development Project',
  'Software / Programming Idea',
  'UI/UX Design & Prototype',
  'Internship / Collaboration',
  'General Inquiry',
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/Abh-i2812/abh-i2812/blob/main/README.md',
    Icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abhishek-yadgalwad-9b759a292',
    Icon: Linkedin,
    external: true,
  },
  {
    label: 'Email',
    href: createGmailComposeUrl(),
    Icon: Mail,
    external: true,
  },
];

interface ContactFooterSectionProps {
  onOpenContactModal: () => void;
}

export function ContactFooterSection({ onOpenContactModal }: ContactFooterSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!subject.trim()) {
      setError('Please add a brief subject.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a short message.');
      return;
    }
    setError('');
    window.open(
      createGmailComposeUrl({ name, email, topic, subject, message }),
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setError('');
  };

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0.75, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative mt-8 rounded-t-[2rem] bg-[#1A1818] text-[#E8E4E0] md:rounded-t-[2.75rem]"
    >
      <div className="mx-auto max-w-[88rem] px-5 pt-20 pb-12 md:px-10 md:pt-28 lg:px-14">
        {/* Top Contact CTA + Multi-Step Form Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Two-Tone Headline (Exact reference style) */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B5A8A8]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PORTFOLIO_OWNER.availabilityStatus}</span>
            </div>

            <h2 className="mt-5 text-[clamp(2.35rem,5.2vw,4.6rem)] leading-[1.01] font-bold tracking-[-0.04em]">
              <span className="block text-[#E8E4E0]">Have an interesting idea?</span>
              <span className="block text-[#7A6F6F]">Let&apos;s make it happen.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#B5A8A8] sm:text-base">
              Whether it&apos;s a web experience, creative coding build, UI/UX concept, or
              a student engineering collaboration—send a note and let&apos;s connect.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenContactModal}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#E8E4E0] py-2 pr-2 pl-5 text-sm font-semibold text-[#1A1818] transition hover:bg-white"
              >
                <span>Open Quick Wizard</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A1818] text-[#E8E4E0] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex cursor-pointer items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-[#E8E4E0] transition hover:bg-white/10"
              >
                See My Work
              </button>
            </div>
          </div>

          {/* Right Smooth Multi-Step Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-white/10 bg-[#221F1F] p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[320px] flex-col items-start justify-center"
                >
                  <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                  <h3 className="mt-4 text-2xl font-bold text-[#E8E4E0]">
                    Gmail draft ready, {name}.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#B5A8A8]">
                    Your inquiry about <span className="text-[#E8E4E0]">{topic}</span>{' '}
                    (&ldquo;{subject}&rdquo;) is ready in Gmail, addressed to{' '}
                    <a className="text-[#E8E4E0] underline" href={`mailto:${PORTFOLIO_OWNER.contactEmail}`}>
                      {PORTFOLIO_OWNER.contactEmail}
                    </a>
                    . Review the draft and press Send to deliver it.
                  </p>
                  <a
                    href={createGmailComposeUrl({ name, email, topic, subject, message })}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E8E4E0] px-5 py-2.5 text-xs font-semibold text-[#1A1818] transition hover:bg-white"
                  >
                    Open Gmail draft
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 cursor-pointer rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-[#E8E4E0] transition hover:bg-white/10"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Step indicator */}
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#988B8B]">
                      {step} of 2
                    </span>
                    <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full bg-[#E8E4E0] transition-all duration-300"
                        style={{ width: step === 1 ? '50%' : '100%' }}
                      />
                    </div>
                  </div>

                  {step === 1 ? (
                    <motion.div
                      key="inline-step-1"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div>
                        <p className="text-base font-semibold text-[#E8E4E0]">
                          What would you like to discuss?
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {TOPICS.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTopic(t)}
                              className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                                topic === t
                                  ? 'border-[#E8E4E0] bg-[#E8E4E0] text-[#1A1818]'
                                  : 'border-white/10 bg-white/5 text-[#E8E4E0]/85 hover:bg-white/10'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inline-subject"
                          className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#988B8B]"
                        >
                          Subject
                        </label>
                        <input
                          id="inline-subject"
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="e.g., Portfolio collaboration or internship"
                          className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-[#E8E4E0] placeholder:text-[#786D6D] focus:border-[#E8E4E0]/50 focus:outline-none"
                        />
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setError('');
                            setStep(2);
                          }}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E8E4E0] px-5 py-2.5 text-xs font-semibold text-[#1A1818] transition hover:bg-white"
                        >
                          <span>Continue</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="inline-step-2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3.5"
                    >
                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="inline-name"
                            className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#988B8B]"
                          >
                            Name
                          </label>
                          <input
                            id="inline-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-[#E8E4E0] placeholder:text-[#786D6D] focus:border-[#E8E4E0]/50 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="inline-email"
                            className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#988B8B]"
                          >
                            Email
                          </label>
                          <input
                            id="inline-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-[#E8E4E0] placeholder:text-[#786D6D] focus:border-[#E8E4E0]/50 focus:outline-none"
                          />
                        </div>
                      </div>

                      {!subject.trim() && (
                        <div>
                          <label
                            htmlFor="inline-subject-2"
                            className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#988B8B]"
                          >
                            Subject
                          </label>
                          <input
                            id="inline-subject-2"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Subject of your message"
                            className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-[#E8E4E0] placeholder:text-[#786D6D] focus:border-[#E8E4E0]/50 focus:outline-none"
                          />
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="inline-message"
                          className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#988B8B]"
                        >
                          Message
                        </label>
                        <textarea
                          id="inline-message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell me about your idea, timeline, or question..."
                          className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-[#E8E4E0] placeholder:text-[#786D6D] focus:border-[#E8E4E0]/50 focus:outline-none"
                        />
                      </div>

                      {error && (
                        <p role="alert" className="text-xs font-medium text-rose-400">
                          {error}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#E8E4E0] transition hover:bg-white/10"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E8E4E0] py-1.5 pr-1.5 pl-4 text-xs font-semibold text-[#1A1818] transition hover:bg-white"
                        >
                          <span>Send Message</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A1818] text-[#E8E4E0]">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Directory (matching step_14_shot_1) */}
        <div className="mt-16 border-t border-white/10 pt-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
            {/* Skills / Disciplines */}
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#857878]">
                Skills
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#E8E4E0]/90">
                {SKILL_DOORS.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo('#skills')}
                      className="cursor-pointer transition hover:text-white"
                    >
                      {d.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigate */}
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#857878]">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#E8E4E0]/90">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About', href: '#about' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Skills', href: '#skills' },
                  { label: 'My Story', href: '#story' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="cursor-pointer transition hover:text-white"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media Links */}
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#857878]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#E8E4E0]/90">
                {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                      aria-label={label === 'Email' ? `Email ${PORTFOLIO_OWNER.contactEmail}` : label}
                      className="inline-flex items-center gap-2 text-[#E8E4E0]/85 transition hover:text-white"
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                      <span>{label}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#857878]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Identity */}
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#857878]">
                Identity
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#B5A8A8]">
                <li className="font-semibold text-[#E8E4E0]">
                  {PORTFOLIO_OWNER.fullName}
                </li>
                <li>{PORTFOLIO_OWNER.roleBadge}</li>
                <li>Aspiring Developer</li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Back to Top */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#857878]">
            <span>
              © {new Date().getFullYear()} {PORTFOLIO_OWNER.fullName}. Crafted with React,
              TypeScript &amp; Motion.
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-[#E8E4E0]/85 transition hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
