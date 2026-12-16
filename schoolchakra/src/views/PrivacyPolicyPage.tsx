import type { ReactNode } from 'react';
import { AlertTriangle, ArrowUp, Clock, ShieldCheck } from 'lucide-react';
import {
  PRIVACY_POLICY_META,
  PRIVACY_POLICY_SECTIONS,
  PRIVACY_SHORT_VERSION,
  type PolicyBlock,
  type PolicySubsection,
} from '../data/privacyPolicy';
import { Badge } from '../components/ui';
import { CTASection, PageHero } from '../components/shared';

function renderInlineText(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|https:\/\/[^\s]+)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('https://')) {
      return (
        <a
          key={idx}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline underline-offset-2 hover:opacity-80 transition-opacity"
          style={{ color: 'var(--brand-hex, #2563EB)' }}
        >
          {token}
        </a>
      );
    }
    return token;
  });
}

function PolicyBlocks({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        if (block.type === 'paragraph') {
          return (
            <p key={idx} className="text-[15px] sm:text-base text-slate-600 leading-[1.75]">
              {renderInlineText(block.text)}
            </p>
          );
        }

        if (block.type === 'callout') {
          return (
            <div
              key={idx}
              role="note"
              className="rounded-xl border border-amber-200/80 bg-amber-50/50 px-4 py-3.5 flex items-start gap-3"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {renderInlineText(block.text)}
              </p>
            </div>
          );
        }

        return (
          <ul key={idx} className="space-y-2.5 text-[15px] sm:text-base text-slate-600 pl-0.5">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-3 leading-[1.7]">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-2.5"
                  style={{ backgroundColor: 'var(--brand-hex, #2563EB)' }}
                />
                <span>{renderInlineText(item)}</span>
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

function ContactClosingSubsection({ sub }: { sub: PolicySubsection }) {
  const introBlock = sub.blocks.find((b) => b.type === 'paragraph');
  const listBlock = sub.blocks.find((b) => b.type === 'list');

  return (
    <div
      id={sub.id}
      className="scroll-mt-24 mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
    >
      <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between gap-3">
        <h3 className="text-sm sm:text-base font-bold tracking-tight flex items-center gap-2">
          <span className="font-mono text-xs text-slate-300">{sub.number}</span>
          <span>{sub.title}</span>
        </h3>
        <ShieldCheck className="w-4 h-4 text-slate-300 shrink-0" />
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {introBlock && introBlock.type === 'paragraph' && (
          <p className="text-sm text-slate-600 leading-relaxed">
            {renderInlineText(introBlock.text)}
          </p>
        )}

        {listBlock && listBlock.type === 'list' && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-slate-200/80">
            {listBlock.items.map((item, idx) => {
              const match = item.match(/^\*\*([^*]+?):\*\*\s*(.+)$/);
              if (!match) {
                return (
                  <div key={idx} className="text-sm text-slate-700">
                    {renderInlineText(item)}
                  </div>
                );
              }
              const [, label, value] = match;
              return (
                <div key={idx}>
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium text-slate-900 mt-1 break-words">
                    {renderInlineText(value)}
                  </dd>
                </div>
              );
            })}
          </dl>
        )}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="TRUST & TRANSPARENCY"
        eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5" />}
        title={
          <>
            SchoolChakra{' '}
            <span
              className="font-normal italic"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Privacy Policy
            </span>
          </>
        }
        description="Understanding how we handle information across the SchoolChakra ecosystem."
        metaStrip={
          <>
            <Badge
              variant="warning"
              size="md"
              leftIcon={<Clock className="w-3.5 h-3.5" />}
            >
              {PRIVACY_POLICY_META.status}
            </Badge>
            <Badge variant="outline" size="md">
              Last updated · {PRIVACY_POLICY_META.lastUpdated}
            </Badge>
          </>
        }
      >
        <div className="max-w-3xl mx-auto text-center pt-8 sm:pt-10 border-t border-slate-200/80">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Your information.{' '}
            <span
              className="font-normal italic"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Our responsibility.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed max-w-2xl mx-auto">
            This policy explains how SchoolChakra collects, receives, uses, stores, discloses and otherwise processes personal information across its websites, applications and school services.
          </p>
        </div>
      </PageHero>

      {/* Editorial Overview: Part 1 (Short Version) + Part 2 (On This Page Directory) */}
      <section className="relative z-10 w-full bg-slate-50/70 py-14 sm:py-20 border-y border-slate-200/80">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          {/* Part 1: Short Version — Typography-driven editorial ledger */}
          <div>
            <header className="pb-6 border-b border-slate-300/80">
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--brand-hex, #2563EB)' }}
              >
                PART 1 • SHORT VERSION
              </p>
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900 mt-2">
                Short version
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 leading-relaxed">
                A concise summary of key privacy commitments before the full policy starting at section 1.
              </p>
            </header>

            <ol className="divide-y divide-slate-200/80 border-b border-slate-300/80">
              {PRIVACY_SHORT_VERSION.map((item, idx) => (
                <li
                  key={item.label}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-[240px_minmax(0,1fr)] gap-2 sm:gap-8 items-baseline"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-mono text-xs font-semibold tabular-nums shrink-0"
                      style={{ color: 'var(--brand-hex, #2563EB)' }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[15px] font-bold text-slate-900 leading-snug tracking-tight">
                      {item.label}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.75] pl-7 sm:pl-0">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Part 2: On This Page — Quiet Editorial Section Index */}
          <div id="on-this-page" className="scroll-mt-24 pt-12 sm:pt-14">
            <div className="pb-4 border-b border-slate-200">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                PART 2 • TOPIC NAVIGATION
              </p>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mt-1.5">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                  On this page
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-500">
                  Jump directly to any numbered section of the Privacy Policy.
                </p>
              </div>
            </div>

            <nav aria-label="On this page" className="mt-4">
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
                {PRIVACY_POLICY_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-2.5 py-2 border-b border-slate-200/60 text-[13px] text-slate-700 hover:text-slate-950 transition-colors"
                    >
                      <span
                        className="font-mono text-[11px] font-semibold tabular-nums shrink-0"
                        style={{ color: 'var(--brand-hex, #2563EB)' }}
                      >
                        {section.number.padStart(2, '0')}
                      </span>
                      <span className="leading-snug group-hover:underline underline-offset-4 decoration-slate-300">
                        {section.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Full Policy Body — Focused Editorial Reading Layout */}
      <section className="relative z-10 w-full bg-white py-14 sm:py-20">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          <div className="divide-y divide-slate-200/80">
            {PRIVACY_POLICY_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 py-10 sm:py-12 first:pt-0 last:pb-0"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span
                      className="block font-mono text-[11px] font-bold uppercase tracking-wider mb-1"
                      style={{ color: 'var(--brand-hex, #2563EB)' }}
                    >
                      Section {section.number.padStart(2, '0')}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 leading-snug">
                      {section.number}. {section.title}
                    </h2>
                  </div>

                  <a
                    href="#on-this-page"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-slate-800 transition-colors shrink-0 mt-1"
                    aria-label={`Back to topic navigation from ${section.title}`}
                  >
                    <ArrowUp className="w-3 h-3" />
                    <span className="hidden sm:inline">Topics</span>
                  </a>
                </div>

                {section.blocks.length > 0 && <PolicyBlocks blocks={section.blocks} />}

                {section.subsections && section.subsections.length > 0 && (
                  <div className="mt-8 space-y-6">
                    {section.subsections.map((sub) =>
                      sub.id === 'contact-information' ? (
                        <ContactClosingSubsection key={sub.id} sub={sub} />
                      ) : (
                        <div
                          key={sub.id}
                          id={sub.id}
                          className="scroll-mt-24 pt-6 border-t border-slate-100 first:pt-5"
                        >
                          <h3 className="text-base sm:text-[17px] font-bold text-slate-900 mb-3 flex items-baseline gap-2">
                            <span
                              className="font-mono text-xs sm:text-sm font-bold shrink-0"
                              style={{ color: 'var(--brand-hex, #2563EB)' }}
                            >
                              {sub.number}
                            </span>
                            <span>{sub.title}</span>
                          </h3>
                          <PolicyBlocks blocks={sub.blocks} />
                        </div>
                      )
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="QUESTIONS OR PRIVACY REQUESTS"
        title="Have questions about privacy or school data?"
        description="Explore our security boundaries or reach out to our team for privacy inquiries, subprocessor details or onboarding questions."
        primaryLabel="Contact Us"
        primaryAction={{ to: '/contact' }}
        secondaryLabel="Review Security"
        secondaryTo="/security"
        surface="slate"
      />
    </>
  );
}
