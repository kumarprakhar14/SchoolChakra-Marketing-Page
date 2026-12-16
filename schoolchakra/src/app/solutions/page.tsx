import type { Metadata } from 'next';
import { SolutionsPage } from '../../views/SolutionsPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Role-Based School ERP Workspaces & Solutions | SchoolChakra',
  description:
    'Dedicated SchoolChakra workspaces for Indian K-12 principals, teachers, and accounts staff—scoped permissions for attendance, homework, and UPI fees.',
  canonicalPath: '/solutions',
  keywords: combineSEOCategories(
    'schoolERP',
    'staff',
    'students',
    'administration'
  ),
});

const SOLUTIONS_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Solutions', path: '/solutions' },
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(SOLUTIONS_BREADCRUMB) }}
      />
      <SolutionsPage />
    </>
  );
}
