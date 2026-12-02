'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldCheck } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#featured', label: 'Featured event' },
  { href: '#schedule', label: 'Monthly schedule' },
  { href: '#hosts', label: 'Hosts & mission' },
  { href: '#posters', label: 'Posters' },
  { href: '#ceu-pricing', label: 'CEU fees' },
  { href: '#register', label: 'Register' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const toggleDrawer = () => {
    const open = !menuOpen;
    setMenuOpen(open);
    if (open) {
      // Move focus to the first drawer link when it opens
      setTimeout(() => drawerRef.current?.querySelector('a')?.focus(), 0);
    }
  };

  const closeDrawer = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-surface)] border-b border-b-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="#home" className="flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-brand)]">
              <svg
                viewBox="0 0 40 40"
                className="w-5 h-5 fill-none stroke-[var(--color-surface)] stroke-2"
                aria-hidden="true"
              >
                <rect x="5" y="6" width="30" height="22" rx="6" />
                <path d="M12 28 L10 34 L18 28 Z" fill="currentColor" />
                <circle cx="15" cy="17" r="2" fill="currentColor" />
                <circle cx="20" cy="17" r="2" fill="currentColor" />
                <circle cx="25" cy="17" r="2" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[var(--text-2xl)] font-bold text-[var(--color-inverse)] tracking-tight">
                TalkABA
              </span>
              <span className="text-[var(--text-label)] text-[var(--color-muted)] tracking-[0.08em]">
                with Nene and Helen
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--text-sm)] font-medium text-[var(--color-text)] focus-ring hover:text-[var(--color-brand)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/admin"
              className="text-[var(--text-sm)] font-medium text-[var(--color-muted)] focus-ring hover:text-[var(--color-brand)] transition-colors flex items-center gap-2"
              title="Admin: Upload monthly posters &amp; manage events"
            >
              <ShieldCheck size={20} />
              <span>Admin / Upload</span>
            </Link>
            <a
              href="https://tinyurl.com/talkABAregForm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[var(--radius-md)] bg-[var(--color-brand)] text-[var(--color-surface)] text-[var(--text-sm)] font-semibold focus-ring hover:bg-[var(--color-brand-hover)] transition-colors"
            >
              Register Free
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/admin"
              className="p-2.5 rounded-[var(--radius-md)] text-[var(--color-muted)] focus-ring hover:bg-[var(--color-base)] hover:text-[var(--color-brand)] transition-colors"
              title="Admin"
              aria-label="Admin"
            >
              <ShieldCheck size={20} />
            </Link>
            <button
              onClick={toggleDrawer}
              className="p-2.5 rounded-[var(--radius-md)] text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer — drop-down below the header (not a slide-from-top) */}
      {menuOpen && (
        <div
          ref={drawerRef}
          className="fixed top-16 left-0 right-0 z-50 bg-[var(--color-surface)] border-b border-b-[var(--color-border)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className="block px-4 py-3 rounded-[var(--radius-md)] text-[var(--text-base)] text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] hover:text-[var(--color-brand)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/admin"
                onClick={closeDrawer}
                className="block px-4 py-3 rounded-[var(--radius-md)] text-[var(--text-base)] text-[var(--color-muted)] focus-ring hover:bg-[var(--color-base)] hover:text-[var(--color-brand)] transition-colors"
              >
                Admin / Upload
              </Link>
              <a
                href="https://tinyurl.com/talkABAregForm"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeDrawer}
                className="block px-5 py-3 rounded-[var(--radius-md)] bg-[var(--color-brand)] text-[var(--color-surface)] text-[var(--text-base)] font-semibold focus-ring hover:bg-[var(--color-brand-hover)] transition-colors text-center"
              >
                Register Free
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
