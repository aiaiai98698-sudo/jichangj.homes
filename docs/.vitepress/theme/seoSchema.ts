export interface BreadcrumbItem {
  label: string
  href?: string
}

const SECTION_MAP: Record<string, { label: string; href: string }> = {
  '/recommend': { label: '机场精选', href: '/recommend/' },
  '/deals': { label: '优惠情报', href: '/deals/' },
  '/pricing': { label: '价格研究', href: '/pricing/' },
  '/brands': { label: '品牌评测', href: '/brands/' },
  '/reviews': { label: '品牌评测', href: '/reviews/' },
  '/shopping-guide': { label: '消费指南', href: '/shopping-guide/' },
  '/scenarios': { label: '应用场景', href: '/scenarios/' },
  '/calendar': { label: '年度消费专题', href: '/calendar/' },
  '/tools': { label: '消费工具', href: '/tools/' },
  '/compare': { label: '品牌对比', href: '/compare/' },
  '/evidence': { label: '事实证据', href: '/evidence/' },
  '/lab': { label: '研究报告', href: '/lab/' },
  '/knowledge': { label: '网络知识', href: '/knowledge/' },
  '/network': { label: '网络技术百科', href: '/network/' },
  '/clients': { label: '客户端知识库', href: '/clients/' },
  '/diagnostics': { label: '故障诊断', href: '/diagnostics/' },
  '/intel': { label: '风险情报', href: '/intel/' },
  '/ai': { label: 'AI 工具库', href: '/ai/' },
  '/resources': { label: '免费资源', href: '/resources/' },
  '/offers': { label: '机场转达', href: '/offers/' },
  '/search': { label: '全站搜索', href: '/search/' },
}

export function buildBreadcrumbs(
  pathStr: string,
  frontmatter: Record<string, any> | undefined,
  pageTitle: string | undefined,
  is404 = false,
): BreadcrumbItem[] {
  const crumbs: BreadcrumbItem[] = [{ label: '首页', href: '/' }]
  if (pathStr === '/' || is404) return crumbs

  const seg = '/' + pathStr.split('/').filter(Boolean)[0]
  const sec = SECTION_MAP[seg]
  if (sec && pathStr !== sec.href) {
    crumbs.push(sec)
  }
  crumbs.push({ label: frontmatter?.breadcrumbTitle || pageTitle || '正文' })
  return crumbs
}

export function buildJsonLdString(
  siteUrl: string,
  canonicalPath: string,
  fm: Record<string, any> | undefined,
  pageTitle: string | undefined,
  pageDescription: string | undefined,
): string {
  const pageUrl = `${siteUrl}${canonicalPath}`
  const isHome = fm?.layout === 'home' || canonicalPath === '/'
  const is404 = canonicalPath === '/404.html'
  const meta = fm || {}

  const org = {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: '机场节 JichangJ',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/logo.svg`,
    },
    sameAs: ['https://t.me/XXFF555333'],
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: '机场节 JichangJ',
    inLanguage: 'zh-CN',
    publisher: { '@id': `${siteUrl}/#organization` },
  }

  const graph: Record<string, unknown>[] = [org, website]

  if (!isHome && !is404) {
    const crumbs = buildBreadcrumbs(canonicalPath, meta, pageTitle, false)
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: crumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.label,
        item: c.href ? `${siteUrl}${c.href}` : pageUrl,
      })),
    })
  }

  if (meta.pageType === 'article' || meta.pageType === 'brand' || meta.pageType === 'tech') {
    graph.push({
      '@type': meta.pageType === 'tech' ? 'TechArticle' : 'Article',
      '@id': `${pageUrl}#article`,
      headline: meta.seoTitle || pageTitle,
      description: meta.description || pageDescription,
      url: pageUrl,
      inLanguage: 'zh-CN',
      mainEntityOfPage: { '@id': pageUrl },
      author: { '@id': `${siteUrl}/#organization` },
      publisher: { '@id': `${siteUrl}/#organization` },
      ...(meta.publishedAt ? { datePublished: String(meta.publishedAt) } : {}),
      ...(meta.updatedAt ? { dateModified: String(meta.updatedAt) } : {}),
    })
  } else if (meta.pageType === 'collection') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#collection`,
      name: meta.seoTitle || pageTitle,
      description: meta.description || pageDescription,
      url: pageUrl,
      inLanguage: 'zh-CN',
    })
  } else if (meta.pageType === 'webapp') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${pageUrl}#app`,
      name: meta.seoTitle || pageTitle,
      description: meta.description || pageDescription,
      url: pageUrl,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
    })
  }

  if (Array.isArray(meta.faqs) && meta.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: meta.faqs.map((item: { question: string; answer: string }) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    })
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  }).replace(/</g, '\\u003c')
}
