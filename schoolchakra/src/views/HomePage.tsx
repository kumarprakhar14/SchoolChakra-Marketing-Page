import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { PUBLISHED_RESOURCES } from '../data/resources';
import {
  Hero,
  Problem,
  RoleSwitcher,
  BentoGrid,
  Architecture,
  FAQ,
  Pilot,
} from '../components/sections';

const FEATURED_RESOURCE_SLUGS = [
  'considerations-choosing-school-erp',
  'reduce-errors-school-fee-management',
  'excel-to-school-management-system',
];

const FEATURED_RESOURCES = PUBLISHED_RESOURCES.filter((article) =>
  FEATURED_RESOURCE_SLUGS.includes(article.slug)
);

export function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <RoleSwitcher />
      <BentoGrid />
      <Architecture />
      <FAQ />
      <FeaturedResources />
      <Pilot />
    </>
  );
}

function FeaturedResources() {
  return (
    <section className="py-16 sm:py-20 border-t border-slate-200/50 bg-slate-50/30">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
            Featured School Administration Guides
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Practical editorial guides for Indian schools on school management
            software, fees, attendance, timetables, and choosing a school ERP.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURED_RESOURCES.map((article) => (
            <Link
              key={article.slug}
              to={`/resources/${article.slug}`}
              className="group block"
            >
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 hover:border-brand/50 hover:shadow-md transition-colors">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-brand transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
                <span className="text-xs font-mono font-bold text-brand tracking-wider uppercase inline-flex items-center gap-1">
                  Read guide <ArrowRight className="w-3 h-3 shrink-0" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
