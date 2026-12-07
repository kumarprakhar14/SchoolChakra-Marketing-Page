import { HelpCircle, CheckCircle2, Shield, HeartHandshake } from 'lucide-react';
import { HOME_FAQ_ITEMS } from '../../data/homeFaq';
import { Badge } from '../ui';
import { FAQAccordion } from '../shared';

export function FAQ() {
  return (
    <section id="faq" className="relative z-10 w-full bg-slate-50 py-16 sm:py-20 border-t border-slate-200/70">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <Badge variant="outline" size="xs" leftIcon={<HelpCircle className="w-3.5 h-3.5" />}>
            FREQUENTLY ASKED QUESTIONS
          </Badge>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 mt-2.5">
            Everything leadership asks before{' '}
            <span className="font-normal italic" style={{ fontFamily: 'var(--font-serif)' }}>
              joining the pilot.
            </span>
          </h2>
          <p className="text-slate-600 mt-2 text-xs sm:text-sm max-w-xl mx-auto">
            Honest answers to common questions about pricing, data ownership, curriculum support, and staff onboarding.
          </p>
        </div>

        {/* Founder Trust Callout */}
        <div className="max-w-3xl mx-auto mb-10 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 mt-0.5"
            style={{ backgroundColor: 'var(--brand-hex, #2563EB)' }}
          >
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-slate-900 block mb-1">
              Built alongside 20+ Indian school administrators
            </span>
            Most ERPs fail because they were adapted from corporate HR tools or foreign universities. We sat inside administrative offices watching fee queues on fee day, paper registers during morning roll call, and timetable conflict chaos on Monday mornings — so SchoolChakra solves what actually breaks.
          </div>
        </div>

        {/* Accordion List */}
        <FAQAccordion items={HOME_FAQ_ITEMS} defaultOpenIndex={0} className="max-w-3xl mx-auto" />

        {/* Trust Badges Bar */}
        <div className="max-w-2xl mx-auto mt-10 pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> No credit card required
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Shield className="w-4 h-4 text-blue-600 shrink-0" /> Zero vendor lock-in
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> 4-day assisted go-live
          </span>
        </div>
      </div>
    </section>
  );
}
