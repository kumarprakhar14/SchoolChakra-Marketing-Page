import type { Metadata } from 'next';
import { PrivacyPolicyPage } from '../../views/PrivacyPolicyPage';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy (Draft) | SchoolChakra',
  description:
    'Read the SchoolChakra Privacy Policy (Draft · Under review) covering school-managed records, children’s data safeguards, push notifications, retention, and privacy rights.',
  canonicalPath: '/privacy-policy',
  keywords: combineSEOCategories('brand', 'schoolERP'),
});

const PRIVACY_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Privacy Policy', path: '/privacy-policy' },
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(PRIVACY_BREADCRUMB) }}
      />
      <PrivacyPolicyPage />
    </>
  );
}
