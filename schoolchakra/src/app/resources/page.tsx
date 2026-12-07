import type { Metadata } from 'next';
import { ResourcesPage } from '../../views/ResourcesPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School Administration & ERP Guides | SchoolChakra',
  description:
    'Browse school administration topics, fee management best practices, attendance workflows, and Help Center guides for Indian K-12 schools adopting a school ERP.',
  canonicalPath: '/resources',
});

const RESOURCES_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Resources', path: '/resources' },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(RESOURCES_BREADCRUMB) }}
      />
      <ResourcesPage />
    </>
  );
}
