import type { Metadata } from 'next';
import { ENV } from '../config/env';
import type { AccordionItem } from '../components/shared';
import type { HelpArticle, HelpCategoryMeta } from '../data/help-center';
import { HOME_FAQ_ITEMS } from '../data/homeFaq';

export const SITE_URL = ENV.siteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'SchoolChakra';

export const DEFAULT_TITLE =
  'School ERP Software in India for K-12 | SchoolChakra';
export const DEFAULT_DESCRIPTION =
  'SchoolChakra is school ERP software in India for CBSE, ICSE & State Board schools—unifying fees, UPI receipts, attendance, timetables & 4 role workspaces.';

export const DEFAULT_KEYWORDS = [
  'SchoolChakra',
  'school ERP',
  'school ERP software',
  'ERP software in India',
  'best school ERP software in India',
  'school management software India',
  'CBSE school ERP',
  'ICSE school management software',
  'school fee management UPI',
  'school attendance and timetable software',
];

export interface BuildMetadataOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noIndex = false,
  keywords,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = canonicalPath
    ? canonicalPath === '/'
      ? '/'
      : canonicalPath.replace(/\/+$/, '')
    : undefined;
  const canonicalUrl = normalizedPath ? `${SITE_URL}${normalizedPath}` : undefined;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      ...(normalizedPath ? { canonical: canonicalUrl } : {}),
      types: {
        'text/plain': [
          { url: '/llms.txt', title: 'SchoolChakra AI Summary (llms.txt)' },
          { url: '/llms-full.txt', title: 'SchoolChakra Full AI Context (llms-full.txt)' },
        ],
        'text/markdown': [
          { url: '/pricing.md', title: 'SchoolChakra Pricing & Pilot Markdown' },
        ],
      },
    },
    openGraph: {
      title,
      description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      siteName: SITE_NAME,
      type: ogType,
      locale: 'en_IN',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/opengraph-image'],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export const ORGANIZATION_JSON_LD = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/Logo_primary.png`,
    width: 1254,
    height: 1254,
  },
  description:
    'SchoolChakra builds multi-tenant K-12 school ERP software in India for CBSE, ICSE, State Board, and IB/IGCSE schools.',
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    url: `${SITE_URL}/contact`,
    availableLanguage: 'English',
  },
};

export const WEBSITE_JSON_LD = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'en-IN',
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
};

export const HOME_SOFTWARE_JSON_LD = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#software`,
  name: SITE_NAME,
  applicationCategory: 'EducationalApplication',
  applicationSubCategory: 'School Management Software / School ERP',
  operatingSystem: 'Web',
  inLanguage: 'en-IN',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    'Cloud-based school ERP software in India for fees, UPI UTR verification, QR PDF receipts, daily attendance, clash-free timetables, assignments, and role-scoped notices.',
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
  audience: {
    '@type': 'Audience',
    audienceType: 'Indian K-12 Schools (CBSE, ICSE, State Boards, IB/IGCSE)',
  },
  featureList: [
    'Four role-scoped workspaces for School Admin, Teachers, Accounts Staff, and Students',
    'UPI UTR payment proof verification and QR-verifiable watermarked PDF fee receipts',
    'Daily attendance with Draft, Lock, 48-hour auto-finalization, and <75% threshold alerts',
    'Weekly timetable builder with teacher and section double-booking conflict guard',
    'Guided CSV import reconciliation for student, teacher, and fee ledgers',
    'Multi-tenant school data isolation and one-click CSV/Excel export',
  ],
  offers: {
    '@type': 'Offer',
    name: 'Founding School Pilot Program (Free of Cost)',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${SITE_URL}/pilot-program`,
    description:
      'Free Founding School Pilot Program with zero setup fees, done-for-you CSV migration, custom branding, 4-day assisted go-live, and easy opt-out anytime.',
  },
};

export function buildFaqJsonLd(items: readonly AccordionItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export const HOME_GRAPH_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    ORGANIZATION_JSON_LD,
    WEBSITE_JSON_LD,
    HOME_SOFTWARE_JSON_LD,
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: HOME_FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export function buildHelpArticleJsonLd(
  article: HelpArticle,
  categoryMeta: HelpCategoryMeta
) {
  const url = `${SITE_URL}/help/${article.category}/${article.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.summary,
        url,
        inLanguage: 'en-IN',
        keywords: article.keywords.join(', '),
        articleSection: categoryMeta.title,
        author: {
          '@id': `${SITE_URL}/#organization`,
        },
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Help Center', item: `${SITE_URL}/help` },
          {
            '@type': 'ListItem',
            position: 3,
            name: categoryMeta.title,
            item: `${SITE_URL}/help/${categoryMeta.slug}`,
          },
          { '@type': 'ListItem', position: 4, name: article.title, item: url },
        ],
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
