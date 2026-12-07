'use client';

import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Search,
  ShieldCheck,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Link } from '../../router';
import {
  ALL_FAQ_ENTRIES,
  FAQ_CATEGORIES,
  type FaqCategoryId,
  type FaqEntry,
} from '../../data/faq';
import { Badge, Button, Card } from '../ui';
import { CATEGORY_ICONS } from '../help/HelpIcons';

const FAQ_CATEGORY_ICONS: Record<FaqCategoryId, LucideIcon> = {
  ...CATEGORY_ICONS,
  'pilot-pricing': ShieldCheck,
};

export function FaqDirectory() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FaqCategoryId | 'all'>('all');
  const [openId, setOpenId] = useState<string | null>(() => ALL_FAQ_ENTRIES[0]?.id ?? null);

  const normalizedQuery = query.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<FaqCategoryId, number> = {
      'getting-started': 0,
      'school-admin': 0,
      teacher: 0,
      student: 0,
      accounts: 0,
      'common-help': 0,
      'pilot-pricing': 0,
    };

    for (const item of ALL_FAQ_ENTRIES) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredEntries = useMemo(() => {
    const tokens = normalizedQuery
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

    return ALL_FAQ_ENTRIES.filter((entry) => {
      if (selectedCategory !== 'all' && entry.category !== selectedCategory) {
        return false;
      }
      if (tokens.length === 0) return true;

      const haystack = [
        entry.question,
        entry.answer,
        entry.audience,
        entry.keywords.join(' '),
        entry.articleRef?.title ?? '',
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [normalizedQuery, selectedCategory]);

  const groupedSections = useMemo(() => {
    const byCategory = new Map<FaqCategoryId, FaqEntry[]>();
    for (const entry of filteredEntries) {
      const list = byCategory.get(entry.category) ?? [];
      list.push(entry);
      byCategory.set(entry.category, list);
    }

    return FAQ_CATEGORIES.map((meta) => ({
      meta,
      items: byCategory.get(meta.id) ?? [],
    })).filter((group) => group.items.length > 0);
  }, [filteredEntries]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="space-y-8">
      {/* Search + Category Filters */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xs space-y-5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g., UPI UTR, 48-hour attendance, CSV import, timetable conflict, ERP ID)..."
            aria-label="Search frequently asked questions"
            className="w-full pl-11 pr-10 py-3 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'text-white border-transparent shadow-2xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300'
            }`}
            style={
              selectedCategory === 'all'
                ? { backgroundColor: 'var(--brand-hex, #2563EB)' }
                : undefined
            }
          >
            <span>All Topics</span>
            <span
              className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-600'
              }`}
            >
              {ALL_FAQ_ENTRIES.length}
            </span>
          </button>

          {FAQ_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const Icon = FAQ_CATEGORY_ICONS[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'text-white border-transparent shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
                style={
                  active ? { backgroundColor: 'var(--brand-hex, #2563EB)' } : undefined
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.shortTitle}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-600'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
          <span>
            Showing <strong className="text-slate-800">{filteredEntries.length}</strong> of{' '}
            {ALL_FAQ_ENTRIES.length} questions
            {selectedCategory !== 'all' && (
              <>
                {' '}
                in{' '}
                <strong className="text-slate-800">
                  {FAQ_CATEGORIES.find((c) => c.id === selectedCategory)?.title}
                </strong>
              </>
            )}
            {normalizedQuery && (
              <>
                {' '}
                matching &ldquo;<strong className="text-slate-800">{query.trim()}</strong>&rdquo;
              </>
            )}
          </span>

          {(normalizedQuery || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold hover:underline cursor-pointer"
              style={{ color: 'var(--brand-hex, #2563EB)' }}
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Grouped FAQ Sections */}
      {groupedSections.length === 0 ? (
        <Card className="bg-white text-center py-12 px-6">
          <p className="text-base font-bold text-slate-900">
            No matching questions found
          </p>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
            Try searching for another term like &ldquo;attendance&rdquo;, &ldquo;UPI&rdquo;,
            &ldquo;CSV&rdquo;, or &ldquo;timetable&rdquo;, or reset filters to browse all topics.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset filters
            </Button>
            <Link to="/help">
              <Button size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Browse Help Center
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-10">
          {groupedSections.map(({ meta, items }) => {
            const Icon = FAQ_CATEGORY_ICONS[meta.id];
            return (
              <section key={meta.id} id={`faq-${meta.id}`} className="scroll-mt-28">
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 pb-3 border-b border-slate-200/80">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 mt-0.5"
                      style={{
                        backgroundColor: 'var(--brand-light, #EFF6FF)',
                        borderColor: 'var(--brand-border, #BFDBFE)',
                        color: 'var(--brand-hex, #2563EB)',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                          {meta.title}
                        </h2>
                        <Badge variant="outline" size="xs">
                          {items.length} {items.length === 1 ? 'question' : 'questions'}
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        {meta.description}
                      </p>
                    </div>
                  </div>

                  {meta.guideLink && (
                    <Link
                      to={meta.guideLink.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline shrink-0"
                      style={{ color: 'var(--brand-hex, #2563EB)' }}
                    >
                      <span>{meta.guideLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>

                {/* Accordion Cards */}
                <div className="space-y-3">
                  {items.map((item) => {
                    const isOpen = openId === item.id;
                    const triggerId = `faq-trigger-${item.id}`;
                    const panelId = `faq-panel-${item.id}`;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all shadow-2xs hover:border-slate-300"
                      >
                        <button
                          id={triggerId}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer transition-colors"
                        >
                          <div className="space-y-1.5 pr-2">
                            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                              {item.audience}
                            </span>
                            <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                              {item.question}
                            </h3>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-slate-900' : ''
                            }`}
                          />
                        </button>

                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          hidden={!isOpen}
                          className={`px-4 pb-4 sm:px-5 sm:pb-5 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 space-y-3 ${
                            isOpen ? 'animate-fadeIn' : 'hidden'
                          }`}
                        >
                          <p>{item.answer}</p>

                          {(item.articleRef || item.relatedLink) && (
                            <div className="pt-2 flex flex-wrap items-center gap-2">
                              {item.articleRef && (
                                <Link
                                  to={`/help/${item.articleRef.category}/${item.articleRef.slug}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                                >
                                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                  <span>Read article: {item.articleRef.title}</span>
                                  <ArrowRight className="w-3 h-3 shrink-0" />
                                </Link>
                              )}
                              {item.relatedLink && (
                                <Link
                                  to={item.relatedLink.to}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                                >
                                  <span>{item.relatedLink.label}</span>
                                  <ArrowRight className="w-3 h-3 shrink-0" />
                                </Link>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
