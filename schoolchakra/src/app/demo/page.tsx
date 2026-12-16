import type { Metadata } from 'next';
import { DemoPage } from '../../views/DemoPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interactive School ERP Software Demo | SchoolChakra',
  description:
    'Try SchoolChakra’s live interactive school ERP demo—switch between Indian CBSE, ICSE & IB school themes, fee ledgers, bulk CSV import, and role dashboards.',
  canonicalPath: '/demo',
  keywords: combineSEOCategories('commercial', 'schoolERP'),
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
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(ORGANIZATION_JSON_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(DEMO_BREADCRUMB) }}
      />
      <DemoPage />
    </>
  );
}
