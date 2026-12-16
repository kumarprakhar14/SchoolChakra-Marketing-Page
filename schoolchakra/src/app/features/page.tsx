import type { Metadata } from 'next';
import { FeaturesPage } from '../../views/FeaturesPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Software Features & Modules | SchoolChakra',
  description:
    'Explore SchoolChakra school ERP modules for Indian K-12 schools: student records, attendance locking, clash-free timetables, assignments, notices & UPI fees.',
  canonicalPath: '/features',
  keywords: combineSEOCategories(
    'schoolERP',
    'academics',
    'attendance',
    'fees',
    'assignments'
  ),
});

const FEATURES_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features' },
]);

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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FEATURES_BREADCRUMB) }}
      />
      <FeaturesPage />
    </>
  );
}
