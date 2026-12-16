import type { Metadata } from 'next';
import { PilotProgramPage } from '../../views/PilotProgramPage';
import { PILOT_PROGRAM_FAQS } from '../../data/pilotProgram';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  serializeJsonLd,
} from '../../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Founding School ERP Pilot Program | SchoolChakra',
  description:
    'Join the free SchoolChakra Founding Pilot Program—includes done-for-you CSV migration, custom branding, staff training, and easy opt-out.',
  canonicalPath: '/pilot-program',
  keywords: combineSEOCategories('commercial', 'brand'),
});

const PILOT_BREADCRUMB = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Pilot Program', path: '/pilot-program' },
]);
const PILOT_FAQ_JSON_LD = buildFaqJsonLd(PILOT_PROGRAM_FAQS);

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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(PILOT_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(PILOT_FAQ_JSON_LD) }}
      />
      <PilotProgramPage />
    </>
  );
}
