import { SitemapUrl, RobotsRule } from '@/types/seo';
import { seoConfig } from './config';
import { topicInfo } from '@/data/topic-qa';
import { suddenTopicInfo } from '@/data/sudden-qa';
import { roleplayTypeInfo } from '@/data/roleplay-qa';

// 콘텐츠가 실제로 바뀐 마지막 날짜 — 요청 시각이 아니라 이 값을 lastmod·pubDate로 쓴다. 콘텐츠를 고칠 때만 갱신할 것.
const CONTENT_UPDATED = new Date('2026-11-20T00:00:00Z');

// 정적 페이지 URL들 — OPIC Bank 라우트
const staticPages = [
  { url: '/', priority: 1.0, changeFrequency: 'daily' as const },
  { url: '/guide', priority: 0.9, changeFrequency: 'monthly' as const },
  { url: '/guide/what-is-opic', priority: 0.9, changeFrequency: 'monthly' as const },
  { url: '/guide/exam-process', priority: 0.9, changeFrequency: 'monthly' as const },
  { url: '/guide/grades', priority: 0.9, changeFrequency: 'monthly' as const },
  { url: '/guide/im-to-ih', priority: 0.8, changeFrequency: 'monthly' as const },
  { url: '/guide/survey-combos', priority: 0.8, changeFrequency: 'monthly' as const },
  { url: '/guide/self-assessment', priority: 0.8, changeFrequency: 'monthly' as const },
  { url: '/guide/roleplay', priority: 0.8, changeFrequency: 'monthly' as const },
  { url: '/guide/sudden-topics', priority: 0.8, changeFrequency: 'monthly' as const },
  { url: '/guide/test-day', priority: 0.8, changeFrequency: 'monthly' as const },
  { url: '/survey', priority: 1.0, changeFrequency: 'monthly' as const },
  { url: '/questions', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/questions/combo', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/questions/sudden', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/questions/roleplay', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/questions/trends', priority: 0.7, changeFrequency: 'weekly' as const },
  { url: '/questions/expected', priority: 0.7, changeFrequency: 'weekly' as const },
  { url: '/expressions', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/expressions/topics', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/expressions/filler', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/expressions/patterns', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/expressions/emotions', priority: 0.7, changeFrequency: 'weekly' as const },
  { url: '/expressions/connectors', priority: 0.7, changeFrequency: 'weekly' as const },
  { url: '/expressions/essentials', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/expressions/everyday', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/grade', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/mp-worksheet', priority: 0.7, changeFrequency: 'monthly' as const },
  { url: '/tips', priority: 0.8, changeFrequency: 'weekly' as const },
  { url: '/about', priority: 0.3, changeFrequency: 'yearly' as const },
  { url: '/contact', priority: 0.3, changeFrequency: 'yearly' as const },
  { url: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
  // 주제 허브 — 개별 상세 URL은 301로 허브에 통합되어 sitemap에서 제외
  ...Object.keys(topicInfo).map((topic) => ({
    url: `/expressions/topics/${topic}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  })),
  ...Object.keys(suddenTopicInfo).map((topic) => ({
    url: `/questions/sudden/${topic}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  })),
  ...Object.keys(roleplayTypeInfo).map((type) => ({
    url: `/questions/roleplay/${type}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  })),
];

// 동적 페이지 URL 생성 함수
export const getDynamicPages = async (): Promise<SitemapUrl[]> => {
  // 실제 프로젝트에서는 데이터베이스나 API에서 동적 페이지 목록을 가져와야 합니다
  // 예시: 블로그 포스트, 상품 페이지 등

  const dynamicPages: SitemapUrl[] = [];

  // 예시: 블로그 포스트가 있다면
  // const posts = await fetchBlogPosts();
  // posts.forEach(post => {
  //   dynamicPages.push({
  //     url: `/blog/${post.slug}`,
  //     lastModified: new Date(post.updatedAt),
  //     priority: 0.6,
  //     changeFrequency: 'weekly'
  //   });
  // });

  return dynamicPages;
};

// 사이트맵 XML 생성
export const generateSitemap = async (): Promise<string> => {
  const staticUrls: SitemapUrl[] = staticPages.map((page) => ({
    url: page.url,
    lastModified: CONTENT_UPDATED,
    priority: page.priority,
    changeFrequency: page.changeFrequency,
  }));

  const dynamicUrls = await getDynamicPages();
  const allUrls = [...staticUrls, ...dynamicUrls];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${allUrls
  .map(
    (url) => `  <url>
    <loc>${seoConfig.siteUrl}${url.url}</loc>
    <lastmod>${url.lastModified?.toISOString() || new Date().toISOString()}</lastmod>
    <changefreq>${url.changeFrequency || 'monthly'}</changefreq>
    <priority>${url.priority || 0.5}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return sitemap;
};

// RSS 피드 생성 — 질문/표현 상세 페이지를 아이템으로 노출해 검색엔진에 "꾸준히 업데이트되는 사이트"임을 알림
export const generateRssFeed = (): string => {
  const items = [
    ...Object.values(topicInfo).map((t) => ({
      title: `오픽 ${t.name} 예상 질문과 모범답안`,
      link: `/expressions/topics/${t.slug}`,
      description: `${t.name} 주제의 묘사·습관·경험 질문과 모범답안`,
    })),
    ...Object.values(suddenTopicInfo).map((t) => ({
      title: `오픽 돌발주제 ${t.name} 예상 질문과 모범답안`,
      link: `/questions/sudden/${t.slug}`,
      description: `돌발주제 ${t.name}의 묘사·습관·경험 질문과 모범답안`,
    })),
    ...Object.values(roleplayTypeInfo).map((t) => ({
      title: `오픽 롤플레이 ${t.name} 예상 질문과 모범답안`,
      link: `/questions/roleplay/${t.slug}`,
      description: t.note,
    })),
  ];

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${seoConfig.siteName}</title>
    <link>${seoConfig.siteUrl}</link>
    <description>${seoConfig.defaultDescription}</description>
    <language>ko</language>
    <atom:link href="${seoConfig.siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${seoConfig.siteUrl}${item.link}</link>
      <guid>${seoConfig.siteUrl}${item.link}</guid>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${CONTENT_UPDATED.toUTCString()}</pubDate>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>`;

  return rss;
};

// robots.txt 생성
export const generateRobotsTxt = (): string => {
  const rules: RobotsRule[] = [
    {
      userAgent: '*',
      allow: ['/'],
      disallow: ['/api/', '/admin/', '/_next/', '/static/', '/private/', '*.json'],
    },
    {
      userAgent: 'Googlebot',
      allow: ['/'],
      disallow: ['/api/', '/admin/'],
      crawlDelay: 1,
    },
  ];

  let robotsTxt = '';

  rules.forEach((rule) => {
    robotsTxt += `User-agent: ${rule.userAgent}\n`;

    if (rule.allow) {
      rule.allow.forEach((path) => {
        robotsTxt += `Allow: ${path}\n`;
      });
    }

    if (rule.disallow) {
      rule.disallow.forEach((path) => {
        robotsTxt += `Disallow: ${path}\n`;
      });
    }

    if (rule.crawlDelay) {
      robotsTxt += `Crawl-delay: ${rule.crawlDelay}\n`;
    }

    robotsTxt += '\n';
  });

  // 사이트맵 URL 추가
  robotsTxt += `Sitemap: ${seoConfig.siteUrl}/sitemap.xml\n`;

  return robotsTxt;
};

// 사이트맵 인덱스 생성 (여러 사이트맵이 있는 경우)
export const generateSitemapIndex = (): string => {
  const sitemaps = [
    { url: '/sitemap.xml', lastModified: new Date() },
    // 추가 사이트맵이 있다면 여기에 추가
    // { url: '/sitemap-news.xml', lastModified: new Date() },
    // { url: '/sitemap-images.xml', lastModified: new Date() },
  ];

  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (sitemap) => `  <sitemap>
    <loc>${seoConfig.siteUrl}${sitemap.url}</loc>
    <lastmod>${sitemap.lastModified.toISOString()}</lastmod>
  </sitemap>`,
  )
  .join('\n')}
</sitemapindex>`;

  return sitemapIndex;
};

// Next.js API 라우트에서 사용할 헬퍼 함수들
export const sitemapHelpers = {
  // 사이트맵 응답 헤더 설정
  setSitemapHeaders: (res: { setHeader: (key: string, value: string) => void }) => {
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  },

  // robots.txt 응답 헤더 설정
  setRobotsHeaders: (res: { setHeader: (key: string, value: string) => void }) => {
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  },
};

// URL 정규화 함수
export const normalizeUrl = (url: string): string => {
  // 중복 슬래시 제거
  url = url.replace(/\/+/g, '/');

  // 마지막 슬래시 제거 (루트 URL 제외)
  if (url.length > 1 && url.endsWith('/')) {
    url = url.slice(0, -1);
  }

  return url;
};

// URL 우선순위 계산 (페이지 깊이 기반)
export const calculatePriority = (url: string): number => {
  const depth = url.split('/').length - 1;

  if (depth === 1) return 1.0; // 홈페이지
  if (depth === 2) return 0.8; // 주요 섹션
  if (depth === 3) return 0.6; // 서브 페이지
  return 0.4; // 깊은 페이지
};

// 페이지 변경 빈도 계산
export const calculateChangeFrequency = (url: string): SitemapUrl['changeFrequency'] => {
  if (url === '/') return 'daily';
  if (url.includes('/blog/') || url.includes('/news/')) return 'weekly';
  if (url.includes('/product/') || url.includes('/service/')) return 'monthly';
  return 'yearly';
};

// 사이트맵 검증
export const validateSitemap = (sitemap: string): boolean => {
  try {
    // XML 형식 기본 검증
    const hasXmlDeclaration = sitemap.includes('<?xml version="1.0"');
    const hasUrlset = sitemap.includes('<urlset');
    const hasClosingUrlset = sitemap.includes('</urlset>');

    return hasXmlDeclaration && hasUrlset && hasClosingUrlset;
  } catch (error) {
    console.error('사이트맵 검증 오류:', error);
    return false;
  }
};
