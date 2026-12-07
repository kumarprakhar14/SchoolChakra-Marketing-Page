import type { Metadata } from 'next';
import { HomePage } from '../views/HomePage';
import {
  buildPageMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  HOME_GRAPH_JSON_LD,
  serializeJsonLd,
} from '../seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  canonicalPath: '/',
  keywords: DEFAULT_KEYWORDS,
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(HOME_GRAPH_JSON_LD),
        }}
      />
      <HomePage />
    </>
  );
}
