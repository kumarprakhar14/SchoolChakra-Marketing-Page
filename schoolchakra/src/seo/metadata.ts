import type { Metadata } from 'next';
import { ENV } from '../config/env';
import type { AccordionItem } from '../components/shared';
import type { HelpArticle, HelpCategoryMeta } from '../data/help-center';
import type { ResourceItem } from '../data/resources';
import { HOME_FAQ_ITEMS } from '../data/homeFaq';

export const SITE_URL = ENV.siteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'SchoolChakra';

export const DEFAULT_TITLE =
  'School Management Software in India | SchoolChakra';
export const DEFAULT_DESCRIPTION =
  'SchoolChakra simplifies school operations with school management software for Indian schools. Manage fees, attendance, timetables, notices, and more in one organized platform.';

export const SEO_KEYWORDS = {
  brand: [
    'SchoolChakra',
    'SchoolChakra school management software',
    'SchoolChakra school ERP',
    'SchoolChakra India',
    'SchoolChakra features',
    'SchoolChakra demo',
  ],

  primary: [
    'school management software',
    'school management software India',
    'school management system',
    'school management system India',
    'best school management software in India',
    'school management platform',
    'school administration software',
    'all in one school management software',
    'school management solution',
    'digital school management system',
  ],

  schoolERP: [
    'school ERP',
    'school ERP software',
    'school ERP software in India',
    'best school ERP software in India',
    'online school ERP software',
    'cloud based school ERP',
    'school ERP system',
    'school ERP for small schools',
    'school ERP for private schools',
    'school ERP with fee management',
    'school ERP with attendance management',
  ],

  administration: [
    'school administration software',
    'school administration management software',
    'school office management software',
    'school operations software',
    'school operations management software',
    'school office automation software',
    'school workflow management software',
    'school record management software',
    'paperless school management',
    'digital school administration',
  ],

  students: [
    'student management software',
    'student management system',
    'student information system India',
    'student record management software',
    'student database management system',
    'student profile management software',
    'student academic record management',
    'student data management system',
  ],

  attendance: [
    'school attendance management software',
    'student attendance management system',
    'online student attendance software',
    'digital attendance management for schools',
    'school attendance tracking software',
    'teacher attendance management software',
    'staff attendance management system',
    'online attendance system for schools',
  ],

  fees: [
    'school fee management software',
    'school fee management system',
    'online school fee management software',
    'school fee collection software',
    'school fee payment management system',
    'school fee tracking software',
    'school fee automation software',
    'UPI fee collection for schools',
    'school fee management with UPI payments',
    'school accounts management software',
  ],

  academics: [
    'school academic management software',
    'academic management system for schools',
    'school timetable management software',
    'online school timetable software',
    'class timetable management system',
    'teacher timetable management software',
    'school class management software',
    'class section management software',
    'subject management software for schools',
    'school calendar management software',
  ],

  staff: [
    'teacher management software',
    'teacher management system',
    'school staff management software',
    'school employee management system',
    'teacher information management system',
    'teacher attendance software',
    'staff attendance software for schools',
    'school faculty management software',
  ],

  assignments: [
    'school assignment management system',
    'student assignment submission software',
    'online assignment management for schools',
    'homework management software for schools',
    'school notice management system',
    'digital notice board for schools',
    'online school notice board',
    'school announcement management software',
  ],

  reports: [
    'school reporting software',
    'school management reporting system',
    'school attendance reporting system',
    'school fee reports software',
    'school management dashboard',
    'school MIS software',
    'school management information system',
  ],

  india: [
    'school management software for Indian schools',
    'school management software for private schools',
    'school management software for small schools',
    'school ERP for small schools',
    'school software for CBSE schools',
    'CBSE school management software',
    'CBSE school ERP software',
    'ICSE school management software',
    'ICSE school ERP software',
    'state board school management software',
    'affordable school management software India',
  ],

  digitization: [
    'how to digitize school operations',
    'school digitization software',
    'digital transformation in school administration',
    'how to manage school administration',
    'how to manage school records digitally',
    'replace school registers with software',
    'automate daily school operations',
    'school workflow automation',
    'digital tools for school administration',
    'paperless school administration system',
  ],

  commercial: [
    'best school management software in India',
    'top school management software India',
    'school ERP software comparison',
    'school management software comparison',
    'affordable school ERP in India',
    'school management software pricing',
    'school ERP software cost in India',
    'school ERP demo',
    'school management software demo',
    'how to choose school management software',
  ],
};

export const ALL_SEO_KEYWORDS = Object.values(SEO_KEYWORDS).flat();

export function combineSEOCategories(
  ...categories: (keyof typeof SEO_KEYWORDS)[]
): string[] {
  return categories.flatMap((cat) => SEO_KEYWORDS[cat]);
}


export interface BuildMetadataOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  keywords?: string[];
  articleMeta?: {
    section: string;
    tags?: string[];
    authors?: string[];
  };
  ogImage?: {
    url: string;
    alt: string;
  };
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noIndex = false,
  keywords,
  articleMeta,
  ogImage,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = canonicalPath
    ? canonicalPath === '/'
      ? '/'
      : canonicalPath.replace(/\/+$/, '')
    : undefined;
  const canonicalUrl = normalizedPath ? `${SITE_URL}${normalizedPath}` : undefined;
  const imageUrl = ogImage?.url ?? '/opengraph-image';
  const imageAlt = ogImage?.alt ?? title;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(articleMeta?.authors && articleMeta.authors.length > 0
      ? { authors: articleMeta.authors.map((name) => ({ name, url: SITE_URL })) }
      : {}),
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
      ...(ogType === 'article' && articleMeta
        ? {
            section: articleMeta.section,
            ...(articleMeta.tags && articleMeta.tags.length > 0
              ? { tags: articleMeta.tags }
              : {}),
            ...(articleMeta.authors && articleMeta.authors.length > 0
              ? { authors: articleMeta.authors }
              : {}),
          }
        : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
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
    'Simplify everyday school operations with SchoolChakra. Manage students, teachers, attendance, fees, academics and more, all in one platform.',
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

function countResourceWords(article: ResourceItem): number {
  const chunks: string[] = [article.title, ...article.intro];
  for (const section of article.sections) {
    chunks.push(section.heading);
    for (const block of section.blocks) {
      if (block.type === 'paragraph') {
        chunks.push(block.text);
      } else if (block.type === 'bullets' || block.type === 'ordered') {
        for (const item of block.items) {
          if (item.lead) chunks.push(item.lead);
          chunks.push(item.text);
        }
      } else if (block.type === 'checklist') {
        chunks.push(...block.items);
      } else if (block.type === 'table') {
        chunks.push(...block.headers);
        for (const row of block.rows) chunks.push(...row);
      }
    }
  }
  for (const faq of article.faqs) {
    chunks.push(faq.question, faq.answer);
  }
  return chunks
    .join(' ')
    .replace(/[`*_#]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function summarizeSectionForHowTo(blocks: ResourceItem['sections'][number]['blocks']): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === 'paragraph') {
      parts.push(block.text);
    } else if (block.type === 'bullets' || block.type === 'ordered') {
      for (const item of block.items) {
        parts.push(item.lead ? `${item.lead} ${item.text}` : item.text);
      }
    }
  }
  return parts.join(' ').replace(/`/g, '').trim();
}

export function buildResourcesCollectionJsonLd(articles: readonly ResourceItem[]) {
  const url = `${SITE_URL}/resources`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_JSON_LD,
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: 'School Administration & ERP Guides | SchoolChakra',
        description:
          'Practical editorial guides for Indian K-12 schools on fee management, attendance workflows, Excel-to-ERP migration, student record digitization, academic year planning, and choosing a school ERP.',
        url,
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: articles.length,
          itemListElement: articles.map((article, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: article.title,
            description: article.seoDescription,
            url: `${SITE_URL}/resources/${article.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: url },
        ],
      },
    ],
  };
}

export function buildResourceArticleJsonLd(article: ResourceItem) {
  const url = `${SITE_URL}/resources/${article.slug}`;
  const ogImageUrl = `${SITE_URL}/resources/${article.slug}/opengraph-image`;
  const wordCount = countResourceWords(article);

  const howToSteps = article.isHowTo
    ? article.sections
        .filter((section) => /^(Step\s+\d+:|\d+\.)\s*/i.test(section.heading))
        .map((section, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: section.heading.replace(/^(Step\s+\d+:|\d+\.)\s*/i, ''),
          text: summarizeSectionForHowTo(section.blocks),
          url: `${url}#${section.id}`,
        }))
        .filter((step) => step.text.length > 0)
    : [];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: article.title,
        alternativeHeadline: article.seoTitle,
        description: article.seoDescription,
        image: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: 1200,
          height: 630,
        },
        url,
        inLanguage: 'en-IN',
        keywords: article.keywords.join(', '),
        articleSection: article.category,
        wordCount,
        timeRequired: `PT${article.readingMinutes}M`,
        about: article.about.map((name) => ({
          '@type': 'Thing',
          name,
        })),
        audience: {
          '@type': 'Audience',
          audienceType: 'Indian K-12 School Principals, Administrators, Teachers, and Accounts Teams',
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '#article-intro'],
        },
        ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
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
      ...(howToSteps.length > 0
        ? [
            {
              '@type': 'HowTo',
              '@id': `${url}#howto`,
              name: article.title,
              description: article.seoDescription,
              totalTime: `PT${article.readingMinutes}M`,
              inLanguage: 'en-IN',
              step: howToSteps,
            },
          ]
        : []),
      ...(article.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: article.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer.replace(/`/g, ''),
                },
              })),
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE_URL}/resources` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
