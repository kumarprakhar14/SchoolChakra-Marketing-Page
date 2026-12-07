import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HELP_CATEGORIES, getCategoryMeta } from '../../../data/help-center';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '../../../seo/metadata';
import { HelpCategoryPage } from '../../../views/HelpCategoryPage';

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return HELP_CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryMeta(slug);
  if (!category) {
    return buildPageMetadata({
      title: 'Guide Not Found — SchoolChakra Help Center',
      description: 'The requested Help Center guide could not be found.',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${category.title} — Help Center | SchoolChakra`,
    description: category.description,
    canonicalPath: `/help/${category.slug}`,
  });
}

export default async function Page({ params }: PageProps) {
  const { category: slug } = await params;
  const category = getCategoryMeta(slug);
  if (!category) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Help Center', path: '/help' },
    { name: category.title, path: `/help/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <HelpCategoryPage category={category} />
    </>
  );
}
