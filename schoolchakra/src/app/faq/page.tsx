import type { Metadata } from 'next';
import { FaqPage } from '../../views/FaqPage';
import { ALL_FAQ_ENTRIES } from '../../data/faq';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Software FAQ & Help Answers | SchoolChakra',
  description:
    'Answers to common SchoolChakra ERP questions: onboarding, CSV migration, attendance lock, UPI UTR verification, and data ownership.',
  canonicalPath: '/faq',
  keywords: combineSEOCategories('schoolERP', 'brand'),
});

const FAQ_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
]);
const FAQ_JSON_LD = buildFaqJsonLd(ALL_FAQ_ENTRIES);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(ORGANIZATION_JSON_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_JSON_LD) }}
      />
      <FaqPage />
    </>
  );
}
