import type { Metadata } from 'next';
import { ResourcesPage } from '../../views/ResourcesPage';
import { PUBLISHED_RESOURCES } from '../../data/resources';
import {
  buildPageMetadata,
  buildResourcesCollectionJsonLd,
  combineSEOCategories,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'School Administration & ERP Guides | SchoolChakra',
  description:
    'Read practical guides on school fee management, attendance workflows, Excel-to-ERP migration, student record digitization, academic year planning, and choosing a school ERP.',
  canonicalPath: '/resources',
  keywords: combineSEOCategories(
    'digitization',
    'administration',
    'schoolERP',
    'fees',
    'attendance',
    'students',
    'academics',
    'india'
  ),
});

const RESOURCES_COLLECTION_JSON_LD =
  buildResourcesCollectionJsonLd(PUBLISHED_RESOURCES);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(RESOURCES_COLLECTION_JSON_LD),
        }}
      />
      <ResourcesPage />
    </>
  );
}
