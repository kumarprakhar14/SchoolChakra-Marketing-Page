import type { Metadata } from 'next';
import { ChangelogPage } from '../../views/ChangelogPage';
import { CHANGELOG_ENTRIES } from '../../data/changelog';
import { buildPageMetadata } from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Product Changelog & Updates | SchoolChakra',
  description:
    'Follow verified SchoolChakra school ERP product improvements, new capabilities, and operational refinements.',
  canonicalPath: '/changelog',
  noIndex: CHANGELOG_ENTRIES.length === 0,
});

export default function Page() {
  return <ChangelogPage />;
}
