import type { Metadata } from 'next';
import { GettingStartedPage } from '../../views/GettingStartedPage';
import { GETTING_STARTED_FAQS } from '../../data/onboarding';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Onboarding & 4-Day Migration Guide | SchoolChakra',
  description:
    'Move from Excel and paper registers to SchoolChakra in 4 days with guided CSV migration, branding setup, and staff training.',
  canonicalPath: '/getting-started',
  keywords: combineSEOCategories('schoolERP', 'administration'),
});

const GS_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Getting Started', path: '/getting-started' },
]);
const GS_FAQ_JSON_LD = buildFaqJsonLd(GETTING_STARTED_FAQS);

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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(GS_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(GS_FAQ_JSON_LD) }}
      />
      <GettingStartedPage />
    </>
  );
}
