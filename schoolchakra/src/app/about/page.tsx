import type { Metadata } from 'next';
import { AboutPage } from '../../views/AboutPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'About SchoolChakra | Built for Indian K-12 Schools',
  description:
    'Learn why SchoolChakra was built alongside 20+ Indian school administrators to replace scattered Excel sheets, paper registers, and chat groups with one ERP.',
  canonicalPath: '/about',
  keywords: combineSEOCategories('brand', 'india'),
});

const ABOUT_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(ABOUT_BREADCRUMB) }}
      />
      <AboutPage />
    </>
  );
}
