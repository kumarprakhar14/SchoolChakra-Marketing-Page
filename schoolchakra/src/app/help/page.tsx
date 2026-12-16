import type { Metadata } from 'next';
import { HelpPage } from '../../views/HelpPage';
import { HELP_FAQS } from '../../data/help';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'SchoolChakra Help Center & User Guides for Schools',
  description:
    'Step-by-step SchoolChakra user guides for admins, teachers, accounts teams, and students covering attendance, timetables, homework, and UPI fees.',
  canonicalPath: '/help',
  keywords: combineSEOCategories(
    'schoolERP',
    'administration',
    'students',
    'staff',
    'fees',
    'attendance',
    'academics',
    'assignments'
  ),
});

const HELP_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Help Center', path: '/help' },
]);
const HELP_FAQ_JSON_LD = buildFaqJsonLd(HELP_FAQS);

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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(HELP_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(HELP_FAQ_JSON_LD) }}
      />
      <HelpPage />
    </>
  );
}
