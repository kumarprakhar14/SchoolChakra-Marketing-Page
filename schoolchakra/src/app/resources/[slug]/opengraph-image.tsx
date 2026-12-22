import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getResourceBySlug, PUBLISHED_RESOURCES } from '../../../data/resources';

export const alt = 'SchoolChakra Resource Guide';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const publicDir = join(process.cwd(), 'public');
const appLogoDataUri = `data:image/png;base64,${readFileSync(join(publicDir, 'App_logo_light.webp')).toString('base64')}`;
const wordmarkDataUri = `data:image/png;base64,${readFileSync(join(publicDir, 'Wordmark.png')).toString('base64')}`;

export function generateStaticParams() {
  return PUBLISHED_RESOURCES.map((article) => ({
    slug: article.slug,
  }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  const category = article?.category ?? 'School Administration';
  const title = article?.title ?? 'School Administration & ERP Guides';
  const excerpt =
    article?.seoDescription ??
    'Practical guides for Indian K-12 schools on fees, attendance, migration, student records, and school ERP operations.';
  const readingTime = article?.readingTime ?? '2-3 min read';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background:
            'radial-gradient(circle at top left, #DBEAFE 0%, #FFFFFF 55%, #F8FAFC 100%)',
          color: '#0F172A',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img src={appLogoDataUri} width={52} height={52} alt="" />
            <img src={wordmarkDataUri} width={288} height={22} alt="SchoolChakra" />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 18px',
              borderRadius: '999px',
              backgroundColor: '#EFF6FF',
              border: '1px solid #BFDBFE',
              color: '#1D4ED8',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: '24px', color: '#475569', lineHeight: 1.4 }}>
            {excerpt}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #CBD5E1',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#334155',
          }}
        >
          <span>Editorial Guide · {readingTime}</span>
          <span style={{ color: '#2563EB', fontWeight: 700 }}>schoolchakra.com/resources</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
