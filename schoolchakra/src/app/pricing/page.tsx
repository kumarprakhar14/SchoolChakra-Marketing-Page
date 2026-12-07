import type { Metadata } from 'next';
import { PricingPage } from '../../views/PricingPage';
import { PRICING_FAQS } from '../../data/pricing';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Pricing & Free Founding Pilot | SchoolChakra',
  description:
    'Join SchoolChakra’s free Founding School Pilot Program with assisted CSV migration, custom branding, and easy opt-out anytime. Standard pricing plans coming soon.',
  canonicalPath: '/pricing',
  keywords: [
    'school ERP pricing India',
    'free school ERP pilot',
    'SchoolChakra pricing',
    'affordable school management software India',
  ],
});

const PRICING_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
]);
const PRICING_FAQ_JSON_LD = buildFaqJsonLd(PRICING_FAQS);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(PRICING_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(PRICING_FAQ_JSON_LD) }}
      />
      <PricingPage />
    </>
  );
}
