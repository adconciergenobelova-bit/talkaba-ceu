'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  ExternalLink,
  Eye,
  CalendarPlus,
} from 'lucide-react';
import type { CEUEvent } from '@/lib/types';
import { fallbackEvents } from '@/lib/events';

interface Props {
  onOpenPosterModal?: (posterUrl: string, title: string) => void;
}

const FILTERS = [
  { id: 'all', label: 'All episodes' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
] as const;

const ICON_SIZE = 14;

export default function ScheduleSection({ onOpenPosterModal }: Props) {
  const [eventsList, setEventsList] = useState<CEUEvent[]>(fallbackEvents);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  // Fetch updated events dynamically from API (preserved: mount, cache no-store)
  useEffect(() => {
    let cancelled = false;
    async function loadEvents() {
      try {
        setLoading(true);
        const res = await fetch(`/api/events?t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' },
        });
        if (!cancelled && res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.events) && data.events.length > 0) {
            setEventsList(data.events);
          }
        }
      } catch (err) {
        // Fall back to static data
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadEvents();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = eventsList.filter((event) => {
    if (filter === 'upcoming') return event.status === 'upcoming';
    if (filter === 'past') return event.status === 'past';
    return true;
  });

  const hasUpcoming = eventsList.some((e) => e.status === 'upcoming');

  // Skeleton row for the loading state
  const SkeletonRow = () => (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
      <div className="grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-3 h-24 w-full">
          <div className="h-8 w-32 rounded bg-[var(--color-border)] mb-2" />
          <div className="h-16 w-full rounded-full bg-[var(--color-border)]" />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <div className="h-6 w-48 rounded bg-[var(--color-border)]" />
          <div className="h-16 w-64 rounded-full bg-[var(--color-border)]" />
          <div className="h-4 w-full rounded bg-[var(--color-border)]" />
          <div className="h-4 w-3/4 rounded bg-[var(--color-border)]" />
        </div>
        <div className="lg:col-span-3 space-y-3">
          <div className="h-8 w-full rounded bg-[var(--color-border)]" />
          <div className="h-8 w-3/4 rounded bg-[var(--color-border)]" />
          <div className="h-8 w-1/2 rounded bg-[var(--color-border)]" />
          <div className="h-8 w-1/2 rounded bg-[var(--color-border)]" />
        </div>
      </div>
    </div>
  );

  return (
    <section id="schedule" className="py-24 bg-[var(--color-base)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-inverse)] tracking-tight">
              Monthly schedule &amp; episodes
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--color-text)] max-w-xl">
              Posters and syllabus are uploaded each month. Browse ongoing masterclasses,
              explore past archives, or subscribe for calendar alerts.
            </p>
          </div>

          {/* Filter pills — sentence case, muted outline style */}
          <div className="flex items-center gap-1.5 self-start md:self-auto">
            {FILTERS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-[var(--radius-md)] text-[var(--text-sm)] font-medium transition-colors focus-ring ${
                  filter === tab.id
                    ? 'bg-[var(--color-brand)] text-[var(--color-surface)] hover:bg-[var(--color-brand-hover)]'
                    : 'border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-base)] hover:text-[var(--color-brand)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule List */}
        <div className="space-y-6">
          {loading ? (
            <div>
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
              <p className="text-[var(--text-base)] text-[var(--color-text)]">
                No events match this filter.
              </p>
            </div>
          ) : (
            filtered.map((event) => {
              const isPast = event.status === 'past';
              const isUpcoming = event.status === 'upcoming';

              // Varied radius by hierarchy: featured (upcoming) gets lg, others md
              const cardRadius = isUpcoming
                ? 'rounded-[var(--radius-lg)]'
                : 'rounded-[var(--radius-md)]';

              return (
                <div
                  key={event.id}
                  className={`${cardRadius} border border-[var(--color-border)] bg-[var(--color-surface)] transition-shadow hover:shadow-[0_4px_12px_rgba(30,29,25,0.06)]`}
                >
                  <div className="p-6 sm:p-8">
                    <div className="grid lg:grid-cols-12 gap-6 items-center">
                      {/* Left: Date & Episode */}
                      <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between lg:justify-center border-b lg:border-b-0 lg:border-r border-[var(--color-border)] pb-4 lg:pb-0 lg:pr-6 gap-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] text-[var(--text-label)] font-semibold ${
                                isUpcoming
                                  ? 'bg-[var(--color-brand)]/10 text-[var(--color-brand)] border-[var(--color-brand)]/20'
                                  : 'bg-[var(--color-muted)]/10 text-[var(--color-muted)] border-[var(--color-muted)]/20'
                              }`}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                aria-hidden="true"
                                style={{
                                  backgroundColor:
                                    isUpcoming ? 'var(--color-brand)' : 'var(--color-muted)',
                                }}
                              />
                              {isUpcoming ? 'Upcoming' : 'Past'}
                            </span>
                            <span className="text-xs font-semibold text-[var(--color-muted)]">
                              Ep. {event.episode}
                            </span>
                          </div>
                          <div className="text-xl sm:text-2xl font-display font-bold text-[var(--color-inverse)] leading-none">
                            {event.month} {event.year}
                          </div>
                        </div>

                        <div className="text-xs text-[var(--color-muted)] space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Clock size={ICON_SIZE} className="text-[var(--color-muted)]" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Video size={ICON_SIZE} className="text-[var(--color-muted)]" />
                            <span>{event.platform}</span>
                          </div>
                        </div>
                      </div>

                      {/* Middle: Content & Presenter */}
                      <div className="lg:col-span-6">
                        <h3 className="text-[var(--text-lg)] font-display font-bold text-[var(--color-inverse)] tracking-tight leading-snug mb-2">
                          {event.title}
                        </h3>

                        <div className="flex items-center gap-2 text-[var(--text-sm)] text-[var(--color-text)] font-medium mb-3">
                          <span className="text-[var(--color-brand)] font-semibold">
                            {event.presenter.name}
                          </span>
                          {event.presenter.credentials && (
                            <span className="text-[var(--text-label)] text-[var(--color-muted)]">
                              {event.presenter.credentials}
                            </span>
                          )}
                          {event.presenter.title && (
                            <span className="text-[var(--text-xs)] text-[var(--color-muted)] hidden sm:inline">
                              • {event.presenter.title}
                            </span>
                          )}
                        </div>

                        {event.presenter.bio && (
                          <p className="text-[var(--text-sm)] text-[var(--color-text)] line-clamp-2 leading-relaxed mb-4">
                            {event.presenter.bio}
                          </p>
                        )}

                        {event.highlights && (
                          <div className="flex flex-wrap gap-2">
                            {event.highlights.map((h, i) => (
                              <span
                                key={i}
                                className="text-[var(--text-xs)] font-medium px-3 py-1 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text)]"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right: Actions & Fees */}
                      <div className="lg:col-span-3 flex flex-col justify-between items-stretch lg:items-end gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[var(--color-border)]">
                        <div className="text-left lg:text-right w-full">
                          <div className="text-[var(--text-xs)] font-semibold text-[var(--color-brand)] tracking-[0.08em]">
                            Participation: free
                          </div>
                          <div className="text-[var(--text-sm)] font-semibold text-[var(--color-text)] mt-0.5">
                            CEU cert:{' '}
                            <span className="text-[var(--color-inverse)]">{event.certification.nigeriaPrice}</span>{' '}
                            /{' '}
                            <span className="text-[var(--color-inverse)]">{event.certification.internationalPrice}</span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col gap-2 w-full">
                          {!isPast ? (
                            <a
                              href={event.registrationLink || 'https://tinyurl.com/talkABAregForm'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full text-center py-3 rounded-[var(--radius-md)] bg-[var(--color-brand)] text-[var(--color-surface)] text-[var(--text-sm)] font-semibold focus-ring hover:bg-[var(--color-brand-hover)] transition-colors flex items-center justify-center gap-2"
                            >
                              Register for this session
                              <ExternalLink size={ICON_SIZE} />
                            </a>
                          ) : (
                            <div className="w-full py-3 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--text-sm)] text-[var(--color-muted)] font-medium text-center">
                              Session completed
                            </div>
                          )}

                          <div className="flex gap-2 w-full">
                            {event.poster && (
                              <button
                                onClick={() =>
                                  onOpenPosterModal?.(
                                    event.poster!,
                                    `${event.month} ${event.year} Official CEU Flyer`
                                  )
                                }
                                className="flex-1 py-3 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--text-sm)] font-medium text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] transition-colors flex items-center justify-center gap-2"
                              >
                                <Eye size={ICON_SIZE} />
                                <span>View flyer</span>
                              </button>
                            )}

                            {!isPast && (
                              <a
                                href={
                                  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                                    `TalkABA CEU: ${event.title}`
                                  )}&details=${encodeURIComponent(
                                    `TalkABA with Nene and Helen\nPresenter: ${event.presenter.name} (${event.presenter.credentials})\nPlatform: ${event.platform}\nZoom: ${event.zoomLink || 'https://tinyurl.com/JoinCEUEvent'}\nPasscode: ${event.zoomPasscode || 'TalkABA'}\nRegistration: ${event.registrationLink || 'https://tinyurl.com/talkABAregForm'}`
                                  )}&location=${encodeURIComponent('Zoom (Online)')}&dates=${event.id.includes('dec') ? '20261216T180000Z/20261216T200000Z' : '20261111T180000Z/20261111T200000Z'}`
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 py-3 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--text-sm)] font-medium text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] transition-colors flex items-center justify-center gap-2"
                                title="Add to Google Calendar"
                              >
                                <CalendarPlus size={ICON_SIZE} />
                                <span>Add to calendar</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Future Month Notice Banner — no emoji */}
        <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--color-brand)] bg-[var(--color-brand)]/10 p-8 text-left">
          <div className="max-w-xl">
            <h4 className="text-[var(--text-lg)] font-display font-bold text-[var(--color-inverse)] tracking-tight mb-2">
              Monthly CEU posters &amp; schedules updated every month
            </h4>
            <p className="text-[var(--text-sm)] text-[var(--color-text)] mb-4">
              Our organizers upload the official flyer and syllabus for each consecutive month as soon as
              the episode topic is confirmed. Stay connected.
            </p>
            {hasUpcoming ? (
              <p className="text-[var(--text-sm)] text-[var(--color-brand)] font-semibold">
                Next up: Episode 3 (January 2027) — announcement coming soon.
              </p>
            ) : (
              <p className="text-[var(--text-sm)] text-[var(--color-brand)] font-semibold">
                No upcoming episodes scheduled yet. Check back for the January 2027 masterclass.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
