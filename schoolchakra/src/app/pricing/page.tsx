import type { Metadata } from 'next';
import { PricingPage } from '../../views/PricingPage';
import { PRICING_FAQS } from '../../data/pricing';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  SITE_URL,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School ERP Pricing & Free Founding Pilot | SchoolChakra',
  description:
    'Join SchoolChakra’s free Founding Pilot Program with assisted CSV migration, custom branding, and easy opt-out anytime.',
  canonicalPath: '/pricing',
  keywords: combineSEOCategories('commercial', 'fees'),
});

const PRICING_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
]);
const PRICING_FAQ_JSON_LD = buildFaqJsonLd(PRICING_FAQS);

const PRICING_PRODUCT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'SchoolChakra Founding School Pilot Program',
  description:
    'Free Founding School Pilot Program with zero setup fees, done-for-you CSV migration, custom branding, 4-day assisted go-live, and easy opt-out anytime.',
  brand: {
    '@type': 'Brand',
    name: 'SchoolChakra',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${SITE_URL}/pilot-program`,
  },
};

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
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(PRICING_PRODUCT_JSON_LD),
        }}
      />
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
