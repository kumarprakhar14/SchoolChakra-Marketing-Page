import type { Metadata } from 'next';
import { SolutionsPage } from '../../views/SolutionsPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Role-Based School ERP Workspaces & Solutions | SchoolChakra',
  description:
    'Dedicated SchoolChakra workspaces for Indian K-12 principals, teachers, accounts staff, and students—scoped permissions for attendance, homework, and UPI fees.',
  canonicalPath: '/solutions',
  keywords: [
    'school ERP for principals',
    'teacher attendance software',
    'school accounts fee software',
    'student portal India',
  ],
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(SOLUTIONS_BREADCRUMB) }}
      />
      <SolutionsPage />
    </>
  );
}
