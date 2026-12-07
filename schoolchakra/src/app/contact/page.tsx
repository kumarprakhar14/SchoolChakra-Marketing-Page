import type { Metadata } from 'next';
import { ContactPage } from '../../views/ContactPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact SchoolChakra | Book a School ERP Walkthrough',
  description:
    'Book a 20-minute SchoolChakra walkthrough, ask about school ERP pricing or CSV migration, or message our team directly on WhatsApp for Indian schools.',
  canonicalPath: '/contact',
  keywords: [
    'contact SchoolChakra',
    'book school ERP demo',
    'school ERP enquiry India',
  ],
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(CONTACT_BREADCRUMB) }}
      />
      <ContactPage />
    </>
  );
}
