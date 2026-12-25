import type { MetadataRoute } from 'next';
import { SITE_URL } from '../seo/metadata';
import { CHANGELOG_ENTRIES } from '../data/changelog';
import { ALL_HELP_ARTICLES, HELP_CATEGORIES } from '../data/help-center';
import { PUBLISHED_RESOURCES } from '../data/resources';

const LAST_MODIFIED = new Date('2026-12-07T00:00:00.000Z');

const PRIMARY_COMMERCIAL_ROUTES = [
  '/',
  '/features',
  '/solutions',
  '/pricing',
  '/pilot-program',
  '/demo',
] as const;

const SUPPORTING_ROUTES = [
  '/getting-started',
  '/security',
  '/about',
  '/contact',
  '/faq',
  '/help',
  '/privacy-policy',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const primaryEntries: MetadataRoute.Sitemap = PRIMARY_COMMERCIAL_ROUTES.map((route) => ({
    url: `${SITE_URL}${route === '/' ? '/' : route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.9,
  }));

  const supportingEntries: MetadataRoute.Sitemap = SUPPORTING_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const resourceEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/resources`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...PUBLISHED_RESOURCES.map((article) => ({
      url: `${SITE_URL}/resources/${article.slug}`,
      lastModified: article.publishedAt ? new Date(article.publishedAt) : LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...(CHANGELOG_ENTRIES.length > 0
      ? [
          {
            url: `${SITE_URL}/changelog`,
            lastModified: LAST_MODIFIED,
            changeFrequency: 'weekly' as const,
            priority: 0.6,
          },
        ]
      : []),
  ];

  const helpCategoryEntries: MetadataRoute.Sitemap = HELP_CATEGORIES.map((category) => ({
    url: `${SITE_URL}/help/${category.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const helpArticleEntries: MetadataRoute.Sitemap = ALL_HELP_ARTICLES.map((article) => ({
    url: `${SITE_URL}/help/${article.category}/${article.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...primaryEntries,
    ...supportingEntries,
    ...resourceEntries,
    ...helpCategoryEntries,
    ...helpArticleEntries,
  ];
}
