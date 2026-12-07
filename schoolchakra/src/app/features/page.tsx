import type { Metadata } from 'next';
import { FeaturesPage } from '../../views/FeaturesPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Software Features & Modules | SchoolChakra',
  description:
    'Explore SchoolChakra school ERP modules for Indian K-12 schools: student records, attendance locking, clash-free timetables, assignments, notices & UPI fees.',
  canonicalPath: '/features',
  keywords: [
    'school ERP features',
    'school management software modules',
    'school attendance software India',
    'school fee UPI software',
    'school timetable software',
  ],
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FEATURES_BREADCRUMB) }}
      />
      <FeaturesPage />
    </>
  );
}
