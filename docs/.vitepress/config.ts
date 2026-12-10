import { defineConfig, type HeadConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'
import { buildJsonLdString } from './theme/seoSchema'

const siteHostname = 'https://jichangj.homes'
const isIndexable = process.env.INDEXABLE !== 'false'

const optionalVerifyHeads: HeadConfig[] = [
  ...(process.env.GSC_VERIFICATION
    ? ([['meta', { name: 'google-site-verification', content: process.env.GSC_VERIFICATION }]] as HeadConfig[])
    : []),
  ...(process.env.BING_VERIFICATION
    ? ([['meta', { name: 'msvalidate.01', content: process.env.BING_VERIFICATION }]] as HeadConfig[])
    : []),
  ...(process.env.BAIDU_VERIFICATION
    ? ([['meta', { name: 'baidu-site-verification', content: process.env.BAIDU_VERIFICATION }]] as HeadConfig[])
    : []),
  ...(process.env.SHENMA_VERIFICATION
    ? ([['meta', { name: 'shenma-site-verification', content: process.env.SHENMA_VERIFICATION }]] as HeadConfig[])
    : []),
]

export default defineConfig({
  lang: 'zh-CN',
  title: '机场节 JichangJ',
  titleTemplate: ':title｜机场节 JichangJ',
  description:
    '机场节（JichangJ）是中文机场推荐与网络订阅消费研究门户，汇集34家机场品牌评测、231条套餐价格数据库、真实优惠码核验、订阅成本账本、客户端与网络技术百科。',
  cleanUrls: false,
  lastUpdated: false,
  appearance: false,
  markdown: {
    headers: {
      level: [2, 3],
    },
  },

  vite: {
    resolve: {
      alias: {
        '@data': fileURLToPath(new URL('../../data', import.meta.url)),
        '@theme': fileURLToPath(new URL('./theme', import.meta.url)),
      },
    },
    build: {
      chunkSizeWarningLimit: 900,
    },
  },

  sitemap: {
    hostname: siteHostname,
    transformItems: (items) => {
      return items
        .filter((item) => {
          const url = item.url || ''
          if (!url) return false
          if (url === '404.html' || url === '/404.html' || url.startsWith('search/')) {
            return false
          }
          return true
        })
        .map((item) => ({
          ...item,
          url: item.url.endsWith('/') ? item.url : `${item.url}/`.replace(/index\.html\/$/, ''),
        }))
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { property: 'og:site_name', content: '机场节 JichangJ' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${siteHostname}/og-cover.svg` }],
    ['meta', { property: 'og:image', content: `${siteHostname}/og-cover.svg` }],
    ...optionalVerifyHeads,
  ],

  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    const rel = pageData.relativePath || 'index.md'

    let canonicalPath = '/'
    if (rel === 'index.md') {
      canonicalPath = '/'
    } else if (rel === '404.md') {
      canonicalPath = '/404.html'
    } else if (rel.endsWith('/index.md')) {
      canonicalPath = `/${rel.slice(0, -'index.md'.length)}`
    } else {
      canonicalPath = `/${rel.replace(/\.md$/, '.html')}`
    }

    const canonicalUrl = `${siteHostname}${canonicalPath}`
    const fm = pageData.frontmatter || {}
    const isNoIndexPage =
      !isIndexable ||
      fm.noindex === true ||
      canonicalPath === '/404.html' ||
      canonicalPath === '/search/'

    heads.push(['link', { rel: 'canonical', href: canonicalUrl }])
    heads.push([
      'meta',
      {
        name: 'robots',
        content: isNoIndexPage ? 'noindex, nofollow' : 'index, follow',
      },
    ])
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }])
    heads.push([
      'meta',
      {
        property: 'og:type',
        content: fm.pageType === 'article' || fm.pageType === 'brand' ? 'article' : 'website',
      },
    ])
    heads.push([
      'meta',
      {
        property: 'og:title',
        content: fm.seoTitle || pageData.title || '机场节 JichangJ',
      },
    ])
    heads.push([
      'meta',
      {
        name: 'twitter:title',
        content: fm.seoTitle || pageData.title || '机场节 JichangJ',
      },
    ])
    heads.push([
      'meta',
      {
        property: 'og:description',
        content:
          fm.description ||
          pageData.description ||
          '机场推荐、品牌评测、套餐优惠与网络消费指南。',
      },
    ])
    heads.push([
      'meta',
      {
        name: 'twitter:description',
        content:
          fm.description ||
          pageData.description ||
          '机场推荐、品牌评测、套餐优惠与网络消费指南。',
      },
    ])

    if (fm.publishedAt) {
      heads.push(['meta', { property: 'article:published_time', content: String(fm.publishedAt) }])
    }
    if (fm.updatedAt) {
      heads.push(['meta', { property: 'article:modified_time', content: String(fm.updatedAt) }])
    }

    if (canonicalPath !== '/404.html') {
      const jsonLd = buildJsonLdString(
        siteHostname,
        canonicalPath,
        fm,
        pageData.title,
        pageData.description,
      )
      heads.push(['script', { type: 'application/ld+json' }, jsonLd])
    }

    return heads
  },
})
