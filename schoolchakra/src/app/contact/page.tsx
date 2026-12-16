import type { Metadata } from 'next';
import { ContactPage } from '../../views/ContactPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact SchoolChakra | Book a School ERP Walkthrough',
  description:
    'Book a 20-minute SchoolChakra walkthrough, ask about ERP pricing or CSV migration, or message us on WhatsApp.',
  canonicalPath: '/contact',
  keywords: combineSEOCategories('brand', 'commercial'),
});

const CONTACT_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(CONTACT_BREADCRUMB) }}
      />
      <ContactPage />
    </>
  );
}
