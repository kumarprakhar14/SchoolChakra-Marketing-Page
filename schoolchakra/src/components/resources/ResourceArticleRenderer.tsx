import type { ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Link } from '../../router';
import {
  getAdjacentResources,
  getRelatedResources,
  type ResourceContentBlock,
  type ResourceItem,
} from '../../data/resources';
import { Badge } from '../ui';
import { HelpTableOfContents, type TocHeading } from '../help/HelpTableOfContents';
import { FAQAccordion, PilotTriggerButton } from '../shared';
import { ResourceChecklist } from './ResourceChecklist';

function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[0.85em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function ContentBlock({ block }: { block: ResourceContentBlock }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {renderInlineCode(block.text)}
        </p>
      );

    case 'bullets':
      return (
        <ul className="space-y-2.5 pl-5 list-disc marker:text-slate-400">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="text-sm sm:text-base text-slate-700 leading-relaxed pl-1"
            >
              {item.lead && (
                <strong className="font-semibold text-slate-900">
                  {item.lead}{' '}
                </strong>
              )}
              {renderInlineCode(item.text)}
            </li>
          ))}
        </ul>
      );

    case 'ordered':
      return (
        <ol className="space-y-3">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full bg-brand text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-2xs"
              >
                {idx + 1}
              </span>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {item.lead && (
                  <strong className="font-semibold text-slate-900">
                    {item.lead}{' '}
                  </strong>
                )}
                {renderInlineCode(item.text)}
              </p>
            </li>
          ))}
        </ol>
      );

    case 'checklist':
      return <ResourceChecklist items={block.items} />;

    case 'table':
      return (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[520px] text-left border-collapse">
            {block.caption && (
              <caption className="sr-only">{block.caption}</caption>
            )}
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-600"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {block.rows.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-slate-50/60 transition-colors">
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                        cellIdx === 0
                          ? 'font-semibold text-slate-900 whitespace-nowrap'
                          : cellIdx === row.length - 1
                            ? 'text-slate-900 font-medium'
                            : 'text-slate-600'
                      }`}
                    >
                      {renderInlineCode(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ResourceArticleRenderer({
  article,
}: {
  article: ResourceItem;
}) {
  const { prev, next } = getAdjacentResources(article.slug);
  const related = getRelatedResources(article, 2);

  const tocHeadings: TocHeading[] = [
    ...article.sections.map((section) => ({
      id: section.id,
      label: section.heading,
      level: 2 as const,
    })),
    ...(article.faqs.length > 0
      ? [
          {
            id: 'frequently-asked-questions',
            label: 'Frequently Asked Questions',
            level: 2 as const,
          },
        ]
      : []),
    ...(article.relatedLinks.length > 0
      ? [
          {
            id: 'related-platform-guides',
            label: 'Related Modules & Guides',
            level: 2 as const,
          },
        ]
      : []),
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_240px] gap-10 lg:gap-14 items-start">
      <article className="min-w-0 max-w-3xl">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-6"
        >
          <Link to="/resources" className="hover:text-slate-900 transition-colors">
            Resources
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-600">{article.category}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-medium truncate">
            {article.title}
          </span>
        </nav>

        {/* Header */}
        <header className="pb-7 border-b border-slate-200/80">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge variant="theme" size="xs">
              {article.category}
            </Badge>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-4">
            <span>
              By{' '}
              <a
                href="/about"
                className="font-semibold text-slate-900 hover:text-brand transition-colors"
              >
                SchoolChakra Editorial
              </a>
            </span>
            <span className="w-px h-3 bg-slate-300 shrink-0" aria-hidden="true" />
            <time dateTime={article.publishedAt ?? ''}>
              Published {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
            </time>
          </div>

          <div id="article-intro" className="mt-5 space-y-3">
            {article.intro.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-base sm:text-lg text-slate-700 leading-relaxed'
                    : 'text-sm sm:text-base text-slate-600 leading-relaxed'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        {/* Article Sections */}
        <div className="divide-y divide-slate-200/70">
          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 py-7 space-y-3.5"
            >
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {section.heading}
              </h2>
              <div className="space-y-3.5">
                {section.blocks.map((block, idx) => (
                  <ContentBlock key={idx} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* End-of-article CTA */}
        <section
          className="mt-4 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden bg-cta-surface"
        >
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[10px] font-mono uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>School Chakra</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
              {article.cta.heading}
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              {article.cta.body}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <PilotTriggerButton
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                useBrandBg
              >
                Apply for Pilot
              </PilotTriggerButton>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-5 py-2.5 text-sm bg-white/10 hover:bg-white/20 text-white border border-white/25 transition-colors"
              >
                <span>Book a Free Demo</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Visible FAQ Section (synced with FAQPage JSON-LD) */}
        {article.faqs.length > 0 && (
          <section
            id="frequently-asked-questions"
            className="scroll-mt-24 pt-9 mt-9 border-t border-slate-200/80"
          >
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
            <FAQAccordion items={article.faqs} defaultOpenIndex={0} />
          </section>
        )}

        {/* Internal Topical Cluster Links */}
        {article.relatedLinks.length > 0 && (
          <section
            id="related-platform-guides"
            className="scroll-mt-24 pt-9 mt-9 border-t border-slate-200/80"
          >
            <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
              Related SchoolChakra Modules &amp; Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {article.relatedLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-300 p-4 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                      {link.kind}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 mt-1 leading-snug">
                      {link.label}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold mt-3 text-slate-700 group-hover:text-blue-700">
                    Explore
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="pt-8 mt-8 border-t border-slate-200/80">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
              More Guides You Might Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/resources/${item.slug}`}
                  className="rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs p-4 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <Badge variant="theme" size="xs" className="mb-2">
                      {item.category}
                    </Badge>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold mt-3 text-slate-700 group-hover:text-blue-700">
                    Read article
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Article navigation"
          className="pt-7 mt-7 border-t border-slate-200/80 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prev ? (
              <Link
                to={`/resources/${prev.slug}`}
                className="rounded-xl border border-slate-200 bg-white hover:border-slate-300 p-4 transition-colors group"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                  <ArrowLeft className="w-3 h-3" />
                  Previous Article
                </span>
                <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 mt-1 leading-snug">
                  {prev.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                to={`/resources/${next.slug}`}
                className="rounded-xl border border-slate-200 bg-white hover:border-slate-300 p-4 text-left sm:text-right transition-colors group"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                  Next Article
                  <ArrowRight className="w-3 h-3" />
                </span>
                <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 mt-1 leading-snug">
                  {next.title}
                </div>
              </Link>
            )}
          </div>

          <div className="pt-1">
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Resources</span>
            </Link>
          </div>
        </nav>
      </article>

      {/* Right Sidebar: On This Page */}
      <HelpTableOfContents headings={tocHeadings} />
    </div>
  );
}
