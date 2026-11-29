import { ArrowRight, BookOpen, CheckCircle2, HelpCircle } from 'lucide-react';
import { Link } from '../router';
import { ALL_HELP_ARTICLES, HELP_CATEGORIES } from '../data/help-center';
import { ALL_FAQ_ENTRIES, FAQ_CATEGORIES } from '../data/faq';
import { Button, Card } from '../components/ui';
import { CTASection, PageHero, SectionHeader } from '../components/shared';
import { FaqDirectory } from '../components/faq/FaqDirectory';

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        eyebrowIcon={<HelpCircle className="w-3.5 h-3.5" />}
        title={
          <>
            Answers from across every{' '}
            <span
              className="font-normal italic"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              SchoolChakra guide.
            </span>
          </>
        }
        description="Search detailed questions and operational answers drawn from all SchoolChakra knowledge articles—covering onboarding, school setup, attendance, timetables, assignments, UPI fee verification, and the Pilot Program."
        metaStrip={
          <>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {ALL_FAQ_ENTRIES.length} answered questions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              All {ALL_HELP_ARTICLES.length} knowledge articles covered
            </span>
            <span>{FAQ_CATEGORIES.length} topic categories</span>
          </>
        }
      />

      {/* Main Searchable FAQ Directory */}
      <section className="relative z-10 w-full bg-slate-50 py-14 sm:py-18 border-y border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqDirectory />
        </div>
      </section>

      {/* Browse Source Knowledge Categories */}
      <section className="relative z-10 w-full bg-white py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <SectionHeader
              eyebrow="KNOWLEDGE BASE"
              eyebrowIcon={<BookOpen className="w-3.5 h-3.5" />}
              title="Need step-by-step instructions?"
              description="Every operational answer above links directly to its full Help Center article with interface overviews and step-by-step workflows."
              className="mb-0"
            />
            <Link to="/help" className="shrink-0">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Open Full Help Center
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HELP_CATEGORIES.map((category) => (
              <Link key={category.slug} to={`/help/${category.slug}`} className="block group">
                <Card hover className="bg-slate-50/70 group-hover:bg-white h-full p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        {category.roleLabel}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="STILL HAVE QUESTIONS?"
        title="Ready to see SchoolChakra in your school?"
        description="Explore the interactive demo, apply for the free Pilot Program, or talk directly with our team."
        primaryLabel="Apply for Pilot"
        primaryAction="pilot-modal"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
        surface="slate"
      />
    </>
  );
}
