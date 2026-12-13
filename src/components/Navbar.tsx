import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'story', label: 'My Story', href: '#story' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  activeSection: string;
  onOpenContactModal: () => void;
  ready?: boolean;
}

export function Navbar({ activeSection, onOpenContactModal, ready = true }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [clock, setClock] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setClock(formatClock(new Date())), 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigateTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -14, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -14, opacity: 0 }}
        transition={{ duration: 0.58, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--line)] bg-[var(--header-glass)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between px-5 pr-12 md:h-[4.5rem] md:px-10 md:pr-16 lg:px-14 lg:pr-20">
          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--fg)] transition hover:bg-[var(--chip-bg-h)] md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          {/* Desktop horizontal nav */}
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.href)}
                  className={`relative cursor-pointer py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors lg:text-[14px] ${
                    isActive
                      ? 'text-[var(--fg)]'
                      : 'text-[var(--fg)]/75 hover:text-[var(--fg)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--fg)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Live local time pill */}
          <div className="flex items-center gap-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3.5 py-1.5 text-[11px] backdrop-blur-sm sm:text-xs">
            <span className="text-[var(--muted)]">Local time</span>
            <span className="font-semibold tabular-nums text-[var(--fg)]">{clock.time}</span>
            <span className="hidden text-[var(--subtle)] sm:inline">·</span>
            <span className="hidden text-[var(--muted)] sm:inline">{clock.date}</span>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen dark numbered menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1A1818] px-6 py-6 text-[#E8E4E0] md:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
                <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#E8E4E0]" />
                <span>{PORTFOLIO_OWNER.firstName}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-[11px] font-medium tracking-[0.15em] uppercase text-[#E8E4E0] transition hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" />
                Close
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  onClick={() => navigateTo(item.href)}
                  className="flex items-baseline gap-4 py-1.5 text-left"
                >
                  <span className="w-6 text-xs tabular-nums text-[#857878]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-3xl font-semibold tracking-tight text-[#E8E4E0] transition hover:text-white sm:text-4xl">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="border-t border-white/12 pt-5">
              <div className="mb-3 text-[11px] tracking-[0.14em] uppercase text-[#857878]">
                LOCAL TIME — {clock.time.toUpperCase()}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContactModal();
                }}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E8E4E0]"
              >
                START A CONVERSATION →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function formatClock(date: Date) {
  const time = date
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toLowerCase()
    .replace(' ', '');
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return { time, date: formattedDate };
}
