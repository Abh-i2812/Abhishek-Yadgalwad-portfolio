import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { createGmailComposeUrl } from '../utils/contactEmail';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const MODAL_TOPICS = [
  'Website or web application',
  'Programming / software project',
  'UI/UX design & prototyping',
  'Creative coding experiment',
  'Internship or collaboration',
];

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState(MODAL_TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setError('');
      setSent(false);
    }, 250);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Fill in your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (!subject.trim()) {
      setError('Add a subject.');
      return;
    }
    if (!message.trim()) {
      setError('Add a brief message.');
      return;
    }
    setError('');
    window.open(
      createGmailComposeUrl({ name, email, topic, subject, message }),
      '_blank',
      'noopener,noreferrer'
    );
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Contact Abhishek Yadgalwad"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[var(--scrim)] p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-6 text-[var(--fg)] shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--fg)]" />
                  <span>Contact</span>
                </div>
                <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  Let&apos;s make it happen.
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Three quick steps to share your idea or reach out.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={handleClose}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-[var(--fg)] transition hover:bg-[var(--surface-2)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="py-10 text-left">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                <h4 className="mt-4 text-xl font-bold">Gmail draft ready, {name}.</h4>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Your message regarding <strong>{topic}</strong> is ready in Gmail,
                  addressed to {PORTFOLIO_OWNER.contactEmail}. Review the draft and press
                  Send to deliver it.
                </p>
                <a
                  href={createGmailComposeUrl({ name, email, topic, subject, message })}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-fg)]"
                >
                  Open Gmail draft
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 cursor-pointer rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-fg)]"
                >
                  Back to Portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5" noValidate>
                {/* Progress bar */}
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-xs font-medium text-[var(--muted)]">
                    {step} of 3
                  </span>
                  <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                    <div
                      className="h-full bg-[var(--fg)] transition-all duration-300"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>

                {step === 1 && (
                  <div className="space-y-2.5">
                    <p className="mb-3 text-sm font-semibold">What are we building?</p>
                    {MODAL_TOPICS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTopic(opt)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          topic === opt
                            ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]'
                            : 'border-[var(--line)] bg-[var(--field)] text-[var(--fg)] hover:border-[var(--fg)]/40'
                        }`}
                      >
                        <span>{opt}</span>
                      </button>
                    ))}
                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="cursor-pointer rounded-full bg-[var(--btn-bg)] px-6 py-2.5 text-xs font-semibold text-[var(--btn-fg)]"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <p className="text-sm font-semibold">What&apos;s the subject &amp; context?</p>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g., Creative developer collaboration"
                        className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--field)] px-4 py-2.5 text-sm focus:border-[var(--fg)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share what you're working on or how we can collaborate..."
                        className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--field)] px-4 py-2.5 text-sm focus:border-[var(--fg)] focus:outline-none"
                      />
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="cursor-pointer rounded-full border border-[var(--line)] px-5 py-2 text-xs font-medium"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="cursor-pointer rounded-full bg-[var(--btn-bg)] px-6 py-2.5 text-xs font-semibold text-[var(--btn-fg)]"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <p className="text-sm font-semibold">Last step: how can I reach you?</p>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                        Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--field)] px-4 py-2.5 text-sm focus:border-[var(--fg)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--field)] px-4 py-2.5 text-sm focus:border-[var(--fg)] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-rose-600">
                        {error}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="cursor-pointer rounded-full border border-[var(--line)] px-5 py-2 text-xs font-medium"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--btn-bg)] py-1.5 pr-1.5 pl-5 text-xs font-semibold text-[var(--btn-fg)]"
                      >
                        <span>Send Message</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--btn-badge-bg)] text-[var(--btn-badge-fg)]">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
