import type { Metadata } from 'next';
import { SecurityPage } from '../../views/SecurityPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Data Security & Tenant Isolation | SchoolChakra',
  description:
    'See how SchoolChakra protects Indian school records with multi-tenant data isolation, role-based access control, 48-hour attendance lock, and CSV exports.',
  canonicalPath: '/security',
  keywords: [
    'school ERP security',
    'multi-tenant school software',
    'school data isolation India',
    'school data export CSV',
  ],
});

const SECURITY_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Security', path: '/security' },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(SECURITY_BREADCRUMB) }}
      />
      <SecurityPage />
    </>
  );
}
