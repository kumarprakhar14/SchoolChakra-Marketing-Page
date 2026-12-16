import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HELP_CATEGORIES, getCategoryMeta } from '../../../data/help-center';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  combineSEOCategories,
  ORGANIZATION_JSON_LD,
  SEO_KEYWORDS,
  serializeJsonLd,
} from '../../../seo/metadata';
import { HelpCategoryPage } from '../../../views/HelpCategoryPage';

interface PageProps {
  params: Promise<{ category: string }>;
}

const HELP_CATEGORY_KEYWORD_CATEGORIES: Record<string, (keyof typeof SEO_KEYWORDS)[]> = {
  'getting-started': ['schoolERP', 'administration'],
  'school-admin': ['administration', 'schoolERP'],
  teacher: ['staff', 'attendance', 'academics'],
  student: ['students', 'attendance', 'academics'],
  accounts: ['fees', 'administration'],
  'common-help': ['schoolERP', 'administration'],
};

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

  const keywordCategories = HELP_CATEGORY_KEYWORD_CATEGORIES[slug] ?? [
    'schoolERP',
    'administration',
  ];

  return buildPageMetadata({
    title: `${category.title} — Help Center | SchoolChakra`,
    description: category.description,
    canonicalPath: `/help/${category.slug}`,
    keywords: combineSEOCategories(...keywordCategories),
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
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(ORGANIZATION_JSON_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <HelpCategoryPage category={category} />
    </>
  );
}
