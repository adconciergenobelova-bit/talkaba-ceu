'use client';

import { Calendar, Clock, Video, ExternalLink } from 'lucide-react';

const ICON_SIZE = 14;

const PRESENTERS = [
  {
    id: 'november-2026',
    month: 'November 2026',
    label: 'Featured presentation',
    episode: 'Episode 1',
    title: 'IBAO Global Leadership in Ethics and Supervision',
    presenter: 'Dr Michael Mueller',
    credentials: 'Ph.D, BCBA-D, IBA',
    role: 'Founder, International Behavior Analysis Organization (IBAO)',
    bio:
      'Dr. Michael Mueller is an internationally acclaimed behavior analyst and the visionary Founder of the International Behavior Analysis Organization (IBAO). In this masterclass, Dr. Mueller shares high-level ethical frameworks, the principles of competent behavioral supervision, and practical strategies to ensure compliance and clinical excellence across borders.',
    highlights: [
      'Global Ethics Standards & IBAO Compliance',
      'Effective Supervision for BCBAs, IBAs & RBTs',
      'Cross-Cultural Application in ABA Clinical Practice',
      'Live Q&A with Dr. Mueller',
    ],
    date: 'Wed, 11 Nov 2026',
    time: '7:00 PM WAT',
    platform: 'Via Zoom',
    poster: '/posters/november-2026.jpg',
    posterTitle: 'November 2026 CEU Poster: Dr Michael Mueller',
  },
  {
    id: 'december-2026',
    month: 'December 2026',
    label: 'Featured presentation',
    episode: 'Episode 2',
    title: "Dr. Ed.'s Model for Behavior Analysis and Intervention: The Loci of Ethics in Action",
    presenter: 'Dr Edward Usifo Asikhia',
    credentials: 'BCBA-D',
    role: 'Doctoral-level Board Certified Behavior Analyst',
    bio:
      'Join us for an insightful session with Dr. Edward Usifo Asikhia (BCBA-D) as he explores the practical and ethical dimensions of behavior analysis and intervention through his proprietary clinical model. Designed for ABA professionals, parents, caregivers and all interested stakeholders.',
    highlights: ["Dr. Ed.'s Model — Behavior Analysis & Intervention", 'The Loci of Ethics — Ethics in Action framework', 'Practical Dimensions — Real-world clinical tools', '2 CEU Units Available — Official certificates awarded'],
    date: 'December 12, 2026',
    time: '7:00 PM WAT',
    platform: 'Zoom (2 CEU Units)',
    poster: '/posters/december-2026.jpg',
    posterTitle: 'December 2026 CEU Poster: Dr. Edward Usifo Asikhia',
  },
] as const;

export default function FeaturedPresenter({ onOpenPosterModal }: { onOpenPosterModal?: (posterUrl: string, title: string) => void }) {
  return (
    <section id="featured" className="py-24 bg-[var(--color-base)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--text-label)] font-medium text-[var(--color-text)]">
            Distinguished faculty &amp; speakers
          </span>
          <h2 className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-inverse)] tracking-tight mt-6 mb-4 leading-[1.1]">
            World-class expertise in applied behavior analysis
          </h2>
          <p className="text-[var(--text-base)] text-[var(--color-text)] leading-relaxed">
            Every month, TalkABA brings you internationally accredited pioneers, founders of credentialing
            bodies, and seasoned BCBA-D scholars shaping the future of global behavior science.
          </p>
        </div>

        {/* Presenters Grid: November & December */}
        <div className="grid lg:grid-cols-2 gap-8">
          {PRESENTERS.map((p) => (
            <div
              key={p.id}
              className="border border-[var(--color-border)] bg-[var(--color-surface)] rounded-[var(--radius-md)] p-8 flex flex-col"
            >
              <div className="flex-1">
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--text-xs)] font-medium text-[var(--color-text)]">
                    {p.label}
                  </span>
                  <span className="text-[var(--text-xs)] font-semibold text-[var(--color-brand)]">
                    {p.episode}
                  </span>
                </div>

                {/* Title & Name */}
                <h3 className="text-[var(--text-xl)] font-display font-bold text-[var(--color-inverse)] mb-1 leading-snug">
                  {p.title}
                </h3>
                <p className="text-[var(--text-lg)] font-bold text-[var(--color-brand)] mb-1">
                  {p.presenter}
                </p>
                <p className="text-[var(--text-xs)] text-[var(--color-muted)] mb-4 flex items-center gap-1.5">
                  <span className="text-[var(--text-label)]">{p.role}</span>
                </p>

                {/* Speaker Bio */}
                <p className="text-[var(--text-sm)] text-[var(--color-text)] leading-relaxed mb-6">
                  {p.bio}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 mb-6">
                  <span className="text-[var(--text-xs)] font-semibold text-[var(--color-text)] block mb-3">
                    Session pillars
                  </span>
                  {p.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-[var(--text-sm)] text-[var(--color-text)]">
                      <span className="shrink-0 mt-[2px]">
                        <span
                          className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-brand)]"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Details & CTAs */}
              <div className="pt-6 border-t border-[var(--color-border)] mt-6">
                <div className="flex flex-wrap items-center gap-3 text-[var(--text-xs)] text-[var(--color-text)] mb-5">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={ICON_SIZE} className="text-[var(--color-muted)]" />
                    <span className="font-semibold">{p.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={ICON_SIZE} className="text-[var(--color-muted)]" />
                    <span className="font-semibold">{p.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Video size={ICON_SIZE} className="text-[var(--color-muted)]" />
                    <span className="font-semibold">{p.platform}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <a
                    href="https://tinyurl.com/talkABAregForm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-[var(--radius-md)] bg-[var(--color-brand)] text-[var(--color-surface)] text-[var(--text-sm)] font-semibold text-center focus-ring hover:bg-[var(--color-brand-hover)] transition-colors"
                  >
                    Register for this session
                  </a>
                  <button
                    onClick={() =>
                      onOpenPosterModal?.(p.poster!, p.posterTitle)
                    }
                    className="flex-1 py-3 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--text-sm)] font-medium text-[var(--color-text)] focus-ring hover:bg-[var(--color-base)] transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="text-[var(--text-label)] text-[var(--color-muted)]" aria-hidden="true">
                      ↓
                    </span>
                    View flyer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
