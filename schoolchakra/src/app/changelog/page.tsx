import type { Metadata } from 'next';
import { ChangelogPage } from '../../views/ChangelogPage';
import { CHANGELOG_ENTRIES } from '../../data/changelog';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Product Changelog & Updates | SchoolChakra',
  description:
    'Follow verified SchoolChakra school ERP product improvements, new capabilities, and operational refinements.',
  canonicalPath: '/changelog',
  keywords: combineSEOCategories('brand', 'commercial'),
  noIndex: CHANGELOG_ENTRIES.length === 0,
});

export default function Page() {
  const CHANGELOG_BREADCRUMB = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Changelog', path: '/changelog' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(CHANGELOG_BREADCRUMB),
        }}
      />
      <ChangelogPage />
    </>
  );
}
