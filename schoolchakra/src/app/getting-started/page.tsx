import type { Metadata } from 'next';
import { GettingStartedPage } from '../../views/GettingStartedPage';
import { GETTING_STARTED_FAQS } from '../../data/onboarding';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Onboarding & 4-Day Migration Guide | SchoolChakra',
  description:
    'Move from Excel and paper registers to SchoolChakra in 4 days with guided CSV data migration, school branding setup, and staff training for Indian schools.',
  canonicalPath: '/getting-started',
  keywords: [
    'school ERP onboarding',
    'school CSV data migration',
    'Excel to school ERP India',
    'SchoolChakra getting started',
  ],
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
