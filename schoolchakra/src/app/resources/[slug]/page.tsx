import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getResourceBySlug,
  PUBLISHED_RESOURCES,
} from '../../../data/resources';
import {
  buildPageMetadata,
  buildResourceArticleJsonLd,
  serializeJsonLd,
} from '../../../seo/metadata';
import { ResourceArticlePage } from '../../../views/ResourceArticlePage';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PUBLISHED_RESOURCES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found — SchoolChakra Resources',
      description: 'The requested resource article could not be found.',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    canonicalPath: `/resources/${article.slug}`,
    ogType: 'article',
    keywords: article.keywords,
    articleMeta: {
      section: article.category,
      tags: article.keywords.slice(0, 12),
      authors: ['SchoolChakra'],
    },
    ogImage: {
      url: `/resources/${article.slug}/opengraph-image`,
      alt: article.seoTitle,
    },
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = buildResourceArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <ResourceArticlePage article={article} />
    </>
  );
}
