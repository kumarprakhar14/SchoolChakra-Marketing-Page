import type { Metadata } from 'next';
import { FaqPage } from '../../views/FaqPage';
import { ALL_FAQ_ENTRIES } from '../../data/faq';
import { buildPageMetadata } from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Frequently Asked Questions (FAQ) — SchoolChakra',
  description:
    'Comprehensive FAQ covering SchoolChakra onboarding, School Admin setup, Teacher attendance and assignments, Student UPI fee payments, Accounts reconciliation, shared tools, and the Pilot Program.',
  canonicalPath: '/faq',
});

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ALL_FAQ_ENTRIES.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, '\\u003c'),
        }}
      />
      <FaqPage />
    </>
  );
}
