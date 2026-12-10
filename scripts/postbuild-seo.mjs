#!/usr/bin/env node
/**
 * Post-build SEO initializer for JichangJ:
 * - Writes environment-aware robots.txt (dev: Disallow /; prod candidate: Allow / + Sitemap)
 * - Normalizes sitemap.xml with deterministic per-URL YYYY-MM-DD lastmod (no build-time drift)
 * - Generates rss.xml from built canonical pages
 * - Writes Cloudflare Pages _headers cleanly matching INDEXABLE mode
 */
import fs from 'node:fs'
import path from 'node:path'
import * as cheerio from 'cheerio'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT_DIR = path.resolve(ROOT, process.env.OUT_DIR || 'docs/.vitepress/dist')
const SITE_URL = 'https://jichangj.homes'
const IS_INDEXABLE = process.env.INDEXABLE !== 'false'

function walkHtml(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue
      results.push(...walkHtml(full))
    } else if (entry.name.endsWith('.html')) {
      results.push(full)
    }
  }
  return results
}

function toCanonicalUrl(htmlPath) {
  const rel = path.relative(OUT_DIR, htmlPath).replace(/\\/g, '/')
  if (rel === 'index.html') return `${SITE_URL}/`
  if (rel === '404.html') return `${SITE_URL}/404.html`
  if (rel.endsWith('/index.html')) {
    return `${SITE_URL}/${rel.slice(0, -'index.html'.length)}`
  }
  return `${SITE_URL}/${rel}`
}

function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error(`Output directory not found: ${OUT_DIR}`)
    process.exit(1)
  }

  // 1. robots.txt
  const robotsContent = IS_INDEXABLE
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`
  fs.writeFileSync(path.join(OUT_DIR, 'robots.txt'), robotsContent, 'utf8')

  // 2. Collect HTML metadata for Sitemap & RSS
  const htmlFiles = walkHtml(OUT_DIR)
  const pages = []

  for (const filePath of htmlFiles) {
    const html = fs.readFileSync(filePath, 'utf8')
    const $ = cheerio.load(html)
    const canonical = $('link[rel="canonical"]').attr('href') || toCanonicalUrl(filePath)
    const robotsMeta = ($('meta[name="robots"]').attr('content') || '').toLowerCase()
    const title = $('title').text().trim()
    const desc = $('meta[name="description"]').attr('content') || ''
    const modifiedTime = $('meta[property="article:modified_time"]').attr('content') || '2026-12-10'
    const lastmod = String(modifiedTime).slice(0, 10)
    const is404 = canonical.endsWith('/404.html')
    const isSearch = canonical.endsWith('/search/')

    pages.push({
      filePath,
      canonical,
      robotsMeta,
      title,
      desc,
      lastmod,
      includeInSitemap: !is404 && !isSearch && (IS_INDEXABLE ? !robotsMeta.includes('noindex') : true),
    })
  }

  // 3. Deterministic sitemap.xml (always keep deterministic valid XML even in dev preview)
  const sitemapEntries = pages
    .filter((p) => !p.canonical.endsWith('/404.html') && !p.canonical.endsWith('/search/'))
    .sort((a, b) => a.canonical.localeCompare(b.canonical))
    .map(
      (p) =>
        `  <url>\n    <loc>${p.canonical}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`,
    )
    .join('\n')

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`
  fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

  // 4. RSS Feed (rss.xml) covering core hubs and flagship brand reviews
  const rssItems = pages
    .filter(
      (p) =>
        !p.canonical.endsWith('/404.html') &&
        !p.canonical.endsWith('/search/') &&
        (p.canonical.includes('/brands/') ||
          p.canonical.endsWith('/recommend/') ||
          p.canonical.endsWith('/deals/') ||
          p.canonical.endsWith('/pricing/') ||
          p.canonical.endsWith('/evidence/') ||
          p.canonical.endsWith('/network/')),
    )
    .slice(0, 30)
    .map((p) => {
      const safeTitle = p.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      const safeDesc = p.desc.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      return `    <item>\n      <title>${safeTitle}</title>\n      <link>${p.canonical}</link>\n      <guid isPermaLink="true">${p.canonical}</guid>\n      <pubDate>${new Date(`${p.lastmod}T08:00:00+08:00`).toUTCString()}</pubDate>\n      <description>${safeDesc}</description>\n    </item>`
    })
    .join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>机场节 JichangJ — 中文机场推荐与网络订阅消费研究门户</title>\n    <link>${SITE_URL}/</link>\n    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n    <description>精选好网络，订阅更有数。机场评测、套餐价格、优惠码核验与网络知识百科。</description>\n    <language>zh-CN</language>\n${rssItems}\n  </channel>\n</rss>\n`
  fs.writeFileSync(path.join(OUT_DIR, 'rss.xml'), rssXml, 'utf8')

  // 5. Cloudflare Pages _headers
  const xRobotsLine = IS_INDEXABLE ? '' : '  X-Robots-Tag: noindex, nofollow\n'
  const headersContent = `/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
${xRobotsLine}
/robots.txt
  Cache-Control: public, max-age=300

/sitemap.xml
  Cache-Control: public, max-age=0, must-revalidate

/rss.xml
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/evidence/*
  Cache-Control: public, max-age=2592000

/images/*
  Cache-Control: public, max-age=2592000
`
  fs.writeFileSync(path.join(OUT_DIR, '_headers'), headersContent, 'utf8')

  console.log('POSTBUILD SEO COMPLETE:', {
    outDir: path.relative(ROOT, OUT_DIR),
    indexable: IS_INDEXABLE,
    htmlCount: htmlFiles.length,
    sitemapUrls: pages.filter((p) => !p.canonical.endsWith('/404.html') && !p.canonical.endsWith('/search/')).length,
  })
}

main()
