'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Clock, Video, ExternalLink, Eye, Copy } from 'lucide-react';
import type { CEUEvent } from '@/lib/types';
import { fallbackEvents, getActiveUpcomingEvent, parseEventDate } from '@/lib/events';

interface HeroProps {
  onOpenPosterModal?: (posterUrl: string, title: string) => void;
  event?: CEUEvent;
}

const ICON_SIZE = 16; // one consistent lucide stroke weight/size

export default function HeroSection({ onOpenPosterModal, event }: HeroProps) {
  const [activeEvent, setActiveEvent] = useState<CEUEvent>(
    event || getActiveUpcomingEvent(fallbackEvents)
  );
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Client-side poll/fetch preserved exactly: mount + focus/visibilitychange, cache no-store
  useEffect(() => {
    async function loadFreshEvents() {
      try {
        const res = await fetch(`/api/events?t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' },
        });
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.events) && data.events.length > 0) {
            const freshActive = getActiveUpcomingEvent(data.events);
            setActiveEvent(freshActive);
          }
        }
      } catch (err) {
        // Fall back to static data
      }
    }

    loadFreshEvents();
    const handleFocus = () => loadFreshEvents();
    window.addEventListener('focus', handleFocus);
    window.addEventListener('visibilitychange', handleFocus);
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('visibilitychange', handleFocus);
    };
  }, []);

  // Live dynamic countdown targeting the active upcoming event's date
  useEffect(() => {
    const targetDate = parseEventDate(activeEvent).getTime();

    const calculateCountdown = () => {
      const now = Date.now();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, [activeEvent]);

  const passcode = activeEvent.zoomPasscode || 'TalkABA';
  const copyPasscode = () => {
    navigator.clipboard.writeText(passcode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pad = (n: number) => String(n).padStart(2, '0');
  const posterPath = activeEvent.poster || '/posters/november-2026.jpg';
  const isLive = activeEvent.status === 'live';
  const hasEvent = Boolean(
    activeEvent.title && activeEvent.presenter?.name
  );

  if (!hasEvent) {
    return (
      <section id="home" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-inverse)] tracking-tight">
              No upcoming masterclass scheduled
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--color-text)]">
              Check back soon — the next free CEU masterclass will be listed here when it is scheduled.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Key Details */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--text-label)] font-semibold text-[var(--color-text)]`}
              >
                {isLive ? (
                  <>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    Live — Continuing Education Unit (CEU) event
                  </>
                ) : (
                  <>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--color-muted)]"
                      aria-hidden="true"
                    />
                    Continuing Education Unit (CEU) event
                  </>
                )}
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--text-label)] font-semibold text-[var(--color-text)]"
              >
                Monthly ABA Learning Series • Episode {activeEvent.episode}
              </span>
            </div>

            <h1 className="font-display text-[var(--text-3xl)] lg:text-[var(--text-4xl)] font-bold text-[var(--color-inverse)] tracking-tight leading-[1.1] mb-5">
              {activeEvent.title}
            </h1>

            <p className="text-[var(--text-lg)] text-[var(--color-text)] leading-relaxed mb-8 max-w-lg">
              A monthly CEU masterclass connecting African and global ABA practitioners, educators,
              and families with leading experts in behavioral science.
            </p>

            {/* Simplified countdown (no nested box chrome) */}
            <div className="mb-8 flex flex-wrap items-end gap-6 text-[var(--text-label)] text-[var(--color-muted)]">
              <div className="flex flex-col">
                <span className="text-[var(--text-xl)] font-display font-bold text-[var(--color-inverse)] leading-none">
                  {timeLeft.days}
                </span>
                <span>days</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[var(--text-xl)] font-display font-bold text-[var(--color-inverse)] leading-none">
                  {timeLeft.hours}
                </span>
                <span>hours</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[var(--text-xl)] font-display font-bold text-[var(--color-inverse)] leading-none">
                  {timeLeft.minutes}
                </span>
                <span>minutes</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[var(--text-xl)] font-display font-bold text-[var(--color-inverse)] leading-none">
                  {timeLeft.seconds}
                </span>
                <span>seconds</span>
              </div>
              <span className="text-xs truncate max-w-[200px]">
                {activeEvent.date} • {activeEvent.time} {activeEvent.timezone}
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 mb-8">
              <a
                href={activeEvent.registrationLink || 'https://tinyurl.com/talkABAregForm'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[var(--radius-md)] bg-[var(--color-brand)] text-[var(--color-surface)] text-[var(--text-sm)] font-semibold focus-ring hover:bg-[var(--color-brand-hover)] transition-colors"
              >
                Register for free CEU
                <ExternalLink size={ICON_SIZE} />
              </a>
              <a
                href={activeEvent.zoomLink || 'https://tinyurl.com/JoinCEUEvent'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--text-sm)] font-semibold text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] transition-colors"
              >
                <Video size={ICON_SIZE} />
                Join Zoom session
              </a>
              <button
                onClick={() =>
                  onOpenPosterModal?.(
                    posterPath,
                    `${activeEvent.month} ${activeEvent.year} CEU Poster: ${activeEvent.presenter.name}`
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--text-sm)] font-semibold text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] transition-colors"
              >
                <Eye size={ICON_SIZE} />
                View flyer
              </button>
            </div>
          </div>

          {/* Right Column: Poster preview card */}
          <div className="lg:col-span-5">
            <div
              onClick={() =>
                onOpenPosterModal?.(
                  posterPath,
                  `${activeEvent.month} ${activeEvent.year} Official CEU Poster`
                )
              }
              className="relative w-full aspect-[3/4] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden cursor-pointer focus-ring hover:shadow-[0_4px_12px_rgba(30,29,25,0.06)] transition-all"
              role="button"
              tabIndex={0}
              aria-label="View poster"
            >
              <Image
                src={posterPath}
                alt={`${activeEvent.month} CEU poster`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 300px"
              />
              <div className="absolute inset-0 bg-[var(--color-surface)]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity group">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-md)] bg-[var(--color-brand)] text-[var(--color-surface)] text-[var(--text-sm)] font-medium">
                  <Eye size={ICON_SIZE} />
                  View poster
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-end gap-3">
              <div>
                <p className="text-[var(--text-label)] font-semibold text-[var(--color-muted)] tracking-[0.08em] uppercase">
                  Featured presentation
                </p>
                <h3 className="text-[var(--text-lg)] font-display font-bold text-[var(--color-inverse)] tracking-tight leading-snug mb-2 line-clamp-2">
                  {activeEvent.title}
                </h3>
                <p className="text-[var(--text-sm)] text-[var(--color-text)]">
                  {activeEvent.presenter.name}{' '}
                  {activeEvent.presenter.credentials && `(${activeEvent.presenter.credentials})`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
