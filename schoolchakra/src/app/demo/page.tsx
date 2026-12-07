import type { Metadata } from 'next';
import { DemoPage } from '../../views/DemoPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interactive School ERP Software Demo | SchoolChakra',
  description:
    'Try SchoolChakra’s live interactive school ERP demo—switch between Indian CBSE, ICSE & IB school themes, fee ledgers, bulk CSV import, and role dashboards.',
  canonicalPath: '/demo',
  keywords: [
    'school ERP demo',
    'interactive school management demo',
    'SchoolChakra live preview',
    'Indian school ERP demo',
  ],
});

const DEMO_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Interactive Demo', path: '/demo' },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(DEMO_BREADCRUMB) }}
      />
      <DemoPage />
    </>
  );
}
