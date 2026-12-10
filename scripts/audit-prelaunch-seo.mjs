#!/usr/bin/env node
/**
 * Read-only Prelaunch SEO / GEO / AEO Audit Script (V6.0 + V2.0).
 * Parses built static HTML/XML/Pagefind artifacts via cheerio without modifying source files.
 */
import fs from 'node:fs'
import path from 'node:path'
import * as cheerio from 'cheerio'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT_DIR = path.resolve(ROOT, process.env.OUT_DIR || 'docs/.vitepress/dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
const SITE_URL = 'https://jichangj.homes'
const IS_INDEXABLE = process.env.INDEXABLE !== 'false'

REPORTS_DIR.mkdir?.()
fs.mkdirSync(REPORTS_DIR, { recursive: true })

function walkHtml(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue
      out.push(...walkHtml(full))
    } else if (entry.name.endsWith('.html')) {
      out.push(full)
    }
  }
  return out
}

function toRelUrl(htmlPath) {
  const rel = path.relative(OUT_DIR, htmlPath).replace(/\\/g, '/')
  if (rel === 'index.html') return '/'
  if (rel === '404.html') return '/404.html'
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`
  return `/${rel}`
}

function countHan(text) {
  const m = text.match(/[\u4e00-\u9fff]/g)
  return m ? m.length : 0
}

function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error(`Build output missing: ${OUT_DIR}`)
    process.exit(1)
  }

  const htmlFiles = walkHtml(OUT_DIR)
  const knownRoutes = new Set(htmlFiles.map(toRelUrl))
  const inboundCounts = new Map()
  for (const r of knownRoutes) inboundCounts.set(r, 0)

  const findings = []
  const inventory = []
  const contentDepth = []
  const idsByUrl = new Map()
  const anchorRefs = []

  const affiliateHosts = [
    'gsyvipaff.com',
    'twilightaff.com',
    'flycataff.com',
    'breezenetaff.com',
    'dalaoyunaff.com',
    'xingdaomeng.com',
    'jlyvipaff.com',
    'speedworldaff.cc',
    'invisibleaff.com',
    'vipaff.cc',
    'v2yunvipaff.com',
    'gntaff.com',
    'kuailicloud.cc',
    '2maoyunaff.cc',
    'roxi123.us',
    'xiaomingtg.com',
    'worryfreeaff.com',
    'fireflyaff.com',
    'yuzoucloud.cc',
    'civetnet.com',
    '1flyunaff.cc',
    'sogoyunaff.cc',
    'kosingaff.com',
    'flashleapaff.com',
    'gcvipaff.com',
    'shandianshuaff.com',
    'yunjiexianaff.com',
    'liulianyunaff.com',
    'shenxingaff.com',
    'huanqiutiaff.com',
    'ladderaff.com',
    'lingdongaff.com',
    'wavenetaff.com',
    'edgenovaaff.cc',
  ]

  for (const filePath of htmlFiles) {
    const relUrl = toRelUrl(filePath)
    const rawHtml = fs.readFileSync(filePath, 'utf8')
    const $ = cheerio.load(rawHtml)

    const titles = $('head title')
    const titleText = titles.first().text().trim()
    const desc = $('head meta[name="description"]').attr('content') || ''
    const canonicals = $('head link[rel="canonical"]')
    const canonical = canonicals.first().attr('href') || ''
    const robotsMetas = $('head meta[name="robots"]')
    const robotsVal = (robotsMetas.first().attr('content') || '').toLowerCase()
    const htmlLang = $('html').attr('lang') || ''
    const h1Count = $('main h1').length
    const h1Text = $('main h1').first().text().trim()

    // Extract visible main content (excluding script, style, header, footer, nav, aside)
    const bodyClone = $('[data-content-body]').first().clone()
    bodyClone.find('script, style, [data-pagefind-ignore]').remove()
    const bodyText = bodyClone.text().replace(/\s+/g, ' ').trim()
    const hanChars = countHan(bodyText)

    // Check unparsed ** markdown bold tokens inside visible text
    if (bodyText.includes('**')) {
      findings.push({
        issueId: `P2-UNPARSED-BOLD-${relUrl}`,
        severity: 'P2',
        url: relUrl,
        detail: 'Visible content contains literal "**" characters',
      })
    }

    // Check duplicate <h2> headings on same page
    const h2Texts = []
    $('[data-content-body] h2').each((_, el) => {
      h2Texts.push($(el).text().trim())
    })
    const dupH2 = h2Texts.filter((t, i) => h2Texts.indexOf(t) !== i)
    if (dupH2.length > 0) {
      findings.push({
        issueId: `P2-DUP-H2-${relUrl}`,
        severity: 'P2',
        url: relUrl,
        detail: `Duplicate H2 headings detected: ${dupH2.join(', ')}`,
      })
    }

    // Check local-path / old-domain leaks
    const localPrefix = '/' + 'Users/'
    if (rawHtml.includes(localPrefix)) {
      findings.push({
        issueId: `P0-LEAK-PATH-${relUrl}`,
        severity: 'P0',
        url: relUrl,
        detail: 'Built HTML contains machine-local home path',
      })
    }

    if (htmlLang !== 'zh-CN') {
      findings.push({
        issueId: `P1-LANG-${relUrl}`,
        severity: 'P1',
        url: relUrl,
        detail: `Expected lang="zh-CN", got "${htmlLang}"`,
      })
    }

    if (titles.length !== 1 || !titleText) {
      findings.push({
        issueId: `P1-TITLE-${relUrl}`,
        severity: 'P1',
        url: relUrl,
        detail: `Expected exactly 1 non-empty <title>, got ${titles.length}`,
      })
    }

    if (canonicals.length !== 1 || !canonical.startsWith(`${SITE_URL}/`)) {
      findings.push({
        issueId: `P0-CANONICAL-${relUrl}`,
        severity: 'P0',
        url: relUrl,
        detail: `Invalid canonical count=${canonicals.length} href="${canonical}"`,
      })
    }

    const expectedNoIndex = !IS_INDEXABLE || relUrl === '/404.html' || relUrl === '/search/'
    if (robotsMetas.length !== 1) {
      findings.push({
        issueId: `P1-ROBOTS-DUP-${relUrl}`,
        severity: 'P1',
        url: relUrl,
        detail: `Expected 1 robots meta tag, got ${robotsMetas.length}`,
      })
    } else if (expectedNoIndex && !robotsVal.includes('noindex')) {
      findings.push({
        issueId: `P0-INDEX-POLICY-${relUrl}`,
        severity: 'P0',
        url: relUrl,
        detail: `Expected noindex under current mode (${IS_INDEXABLE}), got "${robotsVal}"`,
      })
    } else if (!expectedNoIndex && !robotsVal.includes('index')) {
      findings.push({
        issueId: `P0-INDEX-PROD-${relUrl}`,
        severity: 'P0',
        url: relUrl,
        detail: `Expected index, follow in INDEXABLE=true mode, got "${robotsVal}"`,
      })
    }

    if (relUrl !== '/404.html' && h1Count !== 1) {
      findings.push({
        issueId: `P1-H1-${relUrl}`,
        severity: 'P1',
        url: relUrl,
        detail: `Expected exactly 1 H1 inside <main>, got ${h1Count} ("${h1Text}")`,
      })
    }

    // Collect all element IDs on page for fragment-anchor verification
    const pageIds = new Set()
    $('[id]').each((_, el) => {
      const v = $(el).attr('id')
      if (v) pageIds.add(v)
    })
    idsByUrl.set(relUrl, pageIds)

    // Parse JSON-LD strictly (do not default empty body to {})
    const ldScripts = $('script[type="application/ld+json"]')
    if (relUrl !== '/404.html' && ldScripts.length === 0) {
      findings.push({
        issueId: `P1-JSONLD-MISSING-${relUrl}`,
        severity: 'P1',
        url: relUrl,
        detail: 'Expected at least 1 <script type="application/ld+json"> in SSR HTML',
      })
    }
    ldScripts.each((idx, el) => {
      const rawJson = ($(el).html() || '').trim()
      if (!rawJson) {
        findings.push({
          issueId: `P1-JSONLD-EMPTY-${relUrl}-${idx}`,
          severity: 'P1',
          url: relUrl,
          detail: 'SSR <script type="application/ld+json"> is empty (likely missing SSR head injection)',
        })
        return
      }
      try {
        const json = JSON.parse(rawJson)
        const str = JSON.stringify(json)
        if (str.includes('AggregateRating')) {
          findings.push({
            issueId: `P0-FAKE-RATING-${relUrl}`,
            severity: 'P0',
            url: relUrl,
            detail: 'Forbidden AggregateRating Schema detected',
          })
        }
      } catch (e) {
        findings.push({
          issueId: `P1-JSONLD-PARSE-${relUrl}-${idx}`,
          severity: 'P1',
          url: relUrl,
          detail: `Invalid JSON-LD: ${e.message}`,
        })
      }
    })

    // Check internal links & outbound affiliate rel attributes
    let internalOutCount = 0
    $('a[href]').each((_, a) => {
      const href = ($(a).attr('href') || '').trim()
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return
      if (href.startsWith('#')) {
        if (href.length > 1) {
          anchorRefs.push({ from: relUrl, target: relUrl, anchor: decodeURIComponent(href.slice(1)) })
        }
        return
      }
      if (href.startsWith('http://') || href.startsWith('https://')) {
        const isAff = affiliateHosts.some((h) => href.includes(h))
        if (isAff) {
          const rel = ($(a).attr('rel') || '').toLowerCase()
          const target = $(a).attr('target') || ''
          if (!rel.includes('sponsored') || !rel.includes('nofollow') || target !== '_blank') {
            findings.push({
              issueId: `P1-AFF-ATTR-${relUrl}`,
              severity: 'P1',
              url: relUrl,
              detail: `Affiliate link ${href} missing target="_blank" or rel="nofollow sponsored noopener" (got rel="${rel}")`,
            })
          }
        }
        return
      }
      // Internal link
      const cleanPath = href.split('#')[0].split('?')[0]
      if (!cleanPath) return
      // Skip binary/static assets like .png/.jpg/.svg or /pagefind/ assets (not HTML pages like /evidence/)
      if (/\.(png|jpe?g|webp|svg|js|mjs|wasm|css|xml|txt)$/i.test(cleanPath) || cleanPath.startsWith('/pagefind/')) {
        const assetFile = path.join(OUT_DIR, cleanPath.replace(/^\//, ''))
        if (!fs.existsSync(assetFile)) {
          findings.push({
            issueId: `P1-DEAD-ASSET-${relUrl}`,
            severity: 'P1',
            url: relUrl,
            detail: `Broken local asset link: ${cleanPath}`,
          })
        }
        return
      }
      internalOutCount++
      const normalized = cleanPath.endsWith('/') || cleanPath.endsWith('.html') ? cleanPath : `${cleanPath}/`
      if (!knownRoutes.has(normalized) && !knownRoutes.has(cleanPath)) {
        findings.push({
          issueId: `P1-DEAD-LINK-${relUrl}`,
          severity: 'P1',
          url: relUrl,
          detail: `Broken internal link: "${href}" -> "${normalized}"`,
        })
      } else {
        const targetKey = knownRoutes.has(normalized) ? normalized : cleanPath
        if (targetKey !== relUrl) {
          inboundCounts.set(targetKey, (inboundCounts.get(targetKey) || 0) + 1)
        }
        const hashIdx = href.indexOf('#')
        if (hashIdx !== -1 && hashIdx < href.length - 1) {
          anchorRefs.push({
            from: relUrl,
            target: targetKey,
            anchor: decodeURIComponent(href.slice(hashIdx + 1)),
          })
        }
      }
    })

    inventory.push({
      url: relUrl,
      canonical,
      title: titleText,
      robots: robotsVal,
      h1Count,
      hanChars,
      internalOutCount,
    })

    contentDepth.push({
      url: relUrl,
      hanChars,
      isBrand: relUrl.startsWith('/brands/') && relUrl !== '/brands/',
      isFlagship: relUrl === '/brands/guangsuyun/',
    })
  }

  // Check broken internal #fragment anchor targets
  for (const ref of anchorRefs) {
    const targetIds = idsByUrl.get(ref.target)
    if (!targetIds || !targetIds.has(ref.anchor)) {
      findings.push({
        issueId: `P2-BROKEN-ANCHOR-${ref.from}`,
        severity: 'P2',
        url: ref.from,
        detail: `Broken fragment anchor "${ref.target}#${ref.anchor}" (target id missing in built HTML)`,
      })
    }
  }

  // Check orphan pages (excluding /, /404.html)
  for (const [r, cnt] of inboundCounts.entries()) {
    if (r !== '/' && r !== '/404.html' && cnt === 0) {
      findings.push({
        issueId: `P2-ORPHAN-${r}`,
        severity: 'P2',
        url: r,
        detail: 'Page has 0 inbound internal links from other built HTML pages',
      })
    }
  }

  // Check robots.txt, sitemap.xml, rss.xml, pagefind
  const robotsPath = path.join(OUT_DIR, 'robots.txt')
  const sitemapPath = path.join(OUT_DIR, 'sitemap.xml')
  const rssPath = path.join(OUT_DIR, 'rss.xml')
  const pagefindJsPath = path.join(OUT_DIR, 'pagefind', 'pagefind.js')

  if (!fs.existsSync(robotsPath)) {
    findings.push({ issueId: 'P0-MISSING-ROBOTS', severity: 'P0', url: '/robots.txt', detail: 'robots.txt missing' })
  } else {
    const rtxt = fs.readFileSync(robotsPath, 'utf8')
    if (IS_INDEXABLE && rtxt.includes('Disallow: /')) {
      findings.push({ issueId: 'P0-ROBOTS-BLOCK', severity: 'P0', url: '/robots.txt', detail: 'Production robots.txt has Disallow: /' })
    }
  }

  let sitemapUrlCount = 0
  if (!fs.existsSync(sitemapPath)) {
    findings.push({ issueId: 'P0-MISSING-SITEMAP', severity: 'P0', url: '/sitemap.xml', detail: 'sitemap.xml missing' })
  } else {
    const sxml = fs.readFileSync(sitemapPath, 'utf8')
    const locs = [...sxml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
    sitemapUrlCount = locs.length
    if (sitemapUrlCount === 0) {
      findings.push({ issueId: 'P0-EMPTY-SITEMAP', severity: 'P0', url: '/sitemap.xml', detail: 'sitemap.xml has 0 URLs' })
    }
    for (const loc of locs) {
      if (loc.endsWith('/404.html') || loc.endsWith('/search/')) {
        findings.push({ issueId: 'P1-SITEMAP-EXCLUDED', severity: 'P1', url: '/sitemap.xml', detail: `Excluded URL leaked into sitemap: ${loc}` })
      }
      if (!loc.startsWith(`${SITE_URL}/`)) {
        findings.push({ issueId: 'P0-SITEMAP-HOST', severity: 'P0', url: '/sitemap.xml', detail: `Non-canonical host in sitemap: ${loc}` })
      }
    }
  }

  if (!fs.existsSync(rssPath)) {
    findings.push({ issueId: 'P2-MISSING-RSS', severity: 'P2', url: '/rss.xml', detail: 'rss.xml missing' })
  }
  if (!fs.existsSync(pagefindJsPath)) {
    findings.push({ issueId: 'P1-MISSING-PAGEFIND', severity: 'P1', url: '/pagefind/pagefind.js', detail: 'Pagefind index missing' })
  }

  // Write reports
  const invCsv = [
    'url,canonical,robots,h1Count,hanChars,internalOutCount,title',
    ...inventory.map((i) => `"${i.url}","${i.canonical}","${i.robots}",${i.h1Count},${i.hanChars},${i.internalOutCount},"${i.title.replace(/"/g, '""')}"`),
  ].join('\n')
  fs.writeFileSync(path.join(REPORTS_DIR, 'site-url-inventory.csv'), invCsv, 'utf8')

  const depthCsv = [
    'url,hanChars,isBrand,isFlagship',
    ...contentDepth.map((d) => `"${d.url}",${d.hanChars},${d.isBrand},${d.isFlagship}`),
  ].join('\n')
  fs.writeFileSync(path.join(REPORTS_DIR, 'site-content-depth-audit.csv'), depthCsv, 'utf8')

  const p0 = findings.filter((f) => f.severity === 'P0')
  const p1 = findings.filter((f) => f.severity === 'P1')
  const p2 = findings.filter((f) => f.severity === 'P2')

  const validation = {
    auditedAt: '2026-12-10',
    outDir: path.relative(ROOT, OUT_DIR),
    indexableMode: IS_INDEXABLE,
    totalHtmlPages: htmlFiles.length,
    sitemapUrlCount,
    pagefindIndexed: fs.existsSync(pagefindJsPath),
    counts: { P0: p0.length, P1: p1.length, P2: p2.length },
    findings,
  }
  fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-validation.json'), JSON.stringify(validation, null, 2), 'utf8')

  fs.writeFileSync(
    path.join(REPORTS_DIR, 'prelaunch-seo-progress.json'),
    JSON.stringify(
      {
        project: '机场节 JichangJ',
        domain: SITE_URL,
        stage: p0.length === 0 && p1.length === 0 ? 'local-pass' : 'local-fail',
        indexable: IS_INDEXABLE,
        totalPages: htmlFiles.length,
        sitemapUrlCount,
        updatedAt: '2026-12-10',
      },
      null,
      2,
    ),
    'utf8',
  )

  console.log('SEO AUDIT SUMMARY:', validation.counts, { totalHtmlPages: htmlFiles.length, sitemapUrlCount })
  if (p0.length > 0 || p1.length > 0) {
    console.error('BLOCKING ISSUES FOUND:', findings.filter((f) => f.severity === 'P0' || f.severity === 'P1'))
    process.exit(1)
  }
}

main()
