'use client';

export default function AboutHosts() {
  return (
    <section id="hosts" className="py-24 bg-[var(--color-base)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Host photo with caption */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] aspect-[4/3]">
                <img
                  src="/hosts/nene-and-helen.jpg"
                  alt="Nene and Helen - TalkABA Hosts"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-4 text-[var(--text-sm)] text-[var(--color-muted)] leading-relaxed">
                Nene and Helen, founders and conveners of TalkABA, curate the monthly ABA masterclass series
                and bring accredited Continuing Education Unit (CEU) opportunities to Nigeria, across Africa,
                and to practitioners worldwide.
              </p>
            </div>
          </div>

          {/* Right Column: Mission story */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--text-label)] font-medium text-[var(--color-text)]">
              The TalkABA story & purpose
            </span>

            <h2 className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-inverse)] tracking-tight leading-[1.1] mt-6 mb-4">
              Empowering ABA professionals, families & communities worldwide
            </h2>

            <p className="text-[var(--text-base)] text-[var(--color-text)] leading-relaxed mb-6">
              TalkABA with Nene and Helen was born out of a shared passion: to democratize world-class Applied
              Behavior Analysis knowledge and bring accredited Continuing Education Unit (CEU) opportunities to
              Nigeria, across Africa, and to practitioners worldwide.
            </p>

            <p className="text-[var(--text-base)] text-[var(--color-text)] leading-relaxed mb-8 max-w-xl">
              Every month, Nene and Helen curate interactive masterclasses featuring celebrated BCBA-Ds,
              accreditation founders, and clinical innovators. We bridge theoretical research with hands-on,
              compassionate practice — equipping practitioners, therapists, educators, and parents with the tools
              to transform lives.
            </p>

            {/* Core commitments */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-[var(--color-brand)] text-[var(--color-surface)] flex items-center justify-center">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
                <div>
                  <h4 className="text-[var(--text-sm)] font-display font-bold text-[var(--color-inverse)] mb-1">
                    Free participation
                  </h4>
                  <p className="text-[var(--text-sm)] text-[var(--color-text)] leading-relaxed">
                    Cost should never be a barrier to clinical excellence and compassionate learning.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-[var(--color-brand)] text-[var(--color-surface)] flex items-center justify-center">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
                <div>
                  <h4 className="text-[var(--text-sm)] font-display font-bold text-[var(--color-inverse)] mb-1">
                    Affordable CEU certification
                  </h4>
                  <p className="text-[var(--text-sm)] text-[var(--color-text)] leading-relaxed">
                    Official recognized certification priced at ₦3,500 in Nigeria and $5 internationally.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-[var(--color-brand)] text-[var(--color-surface)] flex items-center justify-center">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
                <div>
                  <h4 className="text-[var(--text-sm)] font-display font-bold text-[var(--color-inverse)] mb-1">
                    Global ethical standards
                  </h4>
                  <p className="text-[var(--text-sm)] text-[var(--color-text)] leading-relaxed">
                    Grounded in IBAO and international best practices for supervision and client dignity.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-[var(--color-brand)] text-[var(--color-surface)] flex items-center justify-center">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
                <div>
                  <h4 className="text-[var(--text-sm)] font-display font-bold text-[var(--color-inverse)] mb-1">
                    Inclusive community
                  </h4>
                  <p className="text-[var(--text-sm)] text-[var(--color-text)] leading-relaxed">
                    A warm, welcoming space for practitioners, caregivers, and allied health therapists.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote banner — flat, border token, sentence case */}
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <p className="text-[var(--text-sm)] text-[var(--color-text)] leading-relaxed italic">
                Stay tuned for more learning with Nene and Helen. Bringing Applied Behavior Analysis to the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
