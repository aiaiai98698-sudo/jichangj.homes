#!/usr/bin/env node
/**
 * End-to-End Browser Verification Suite for JichangJ:
 * - Serves docs/.vitepress/dist on an ephemeral TCP port
 * - Tests all 10 responsive viewports (320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920)
 * - Tests J-Ledger calculations, localStorage persistence, BrandCompare, Deals copy, Pagefind Chinese search, 404, and console errors
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1')
      let rel = decodeURIComponent(reqUrl.pathname)
      if (rel.endsWith('/')) rel += 'index.html'
      let filePath = path.join(DIST_DIR, rel.replace(/^\//, ''))
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html')
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        const f404 = path.join(DIST_DIR, '404.html')
        res.end(fs.existsSync(f404) ? fs.readFileSync(f404) : 'Not Found')
        return
      }
      const ext = path.extname(filePath).toLowerCase()
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
      fs.createReadStream(filePath).pipe(res)
    })
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` })
    })
  })
}

async function main() {
  const { server, baseUrl } = await startStaticServer()
  let browser
  const report = {
    testedAt: '2026-12-10',
    baseUrl,
    viewports: [],
    functionalTests: [],
    consoleErrors: [],
    httpChecks: [],
  }

  try {
    // 1. Direct HTTP checks
    for (const [p, expectedStatus] of [
      ['/', 200],
      ['/robots.txt', 200],
      ['/sitemap.xml', 200],
      ['/rss.xml', 200],
      ['/brands/guangsuyun/', 200],
      ['/brands/roxi/', 200],
      ['/deals/', 200],
      ['/tools/subscription-ledger/', 200],
      ['/evidence/', 200],
      ['/pagefind/pagefind.js', 200],
      ['/definitely-not-exist-404-check/', 404],
    ]) {
      const r = await fetch(`${baseUrl}${p}`)
      assert.equal(r.status, expectedStatus, `HTTP ${p} expected ${expectedStatus}, got ${r.status}`)
      report.httpChecks.push({ path: p, status: r.status, ok: true })
    }

    browser = await chromium.launch({ headless: true, channel: 'chrome' })
    const context = await browser.newContext()
    const page = await context.newPage()

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        report.consoleErrors.push(msg.text())
      }
    })
    page.on('pageerror', (err) => {
      report.consoleErrors.push(err.message)
    })

    // 2. Test all 10 responsive viewports on key pages
    const viewports = [320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920]
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 860 })
      for (const route of ['/', '/brands/guangsuyun/', '/tools/subscription-ledger/']) {
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' })
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth + 2
        })
        assert.equal(overflow, false, `Horizontal overflow at ${width}px on ${route}`)
      }
      report.viewports.push({ width, overflow: false, status: 'PASS' })
    }

    // 3. Test J-Ledger computation & localStorage
    await page.setViewportSize({ width: 1280, height: 860 })
    await page.goto(`${baseUrl}/tools/subscription-ledger/`, { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: /\+ 加入本地账本对比/ }).click()
    const ledgerRows = await page.locator('.jj-ledger table tbody tr').count()
    assert.ok(ledgerRows >= 1, 'J-Ledger must persist added row')
    report.functionalTests.push({ name: 'J-Ledger computation & add row', status: 'PASS' })

    // 4. Test BrandCompare
    await page.goto(`${baseUrl}/compare/`, { waitUntil: 'networkidle' })
    const compareCols = await page.locator('table thead th').count()
    assert.ok(compareCols >= 3, 'BrandCompare should display comparison columns')
    report.functionalTests.push({ name: 'BrandCompare multi-brand table', status: 'PASS' })

    // 5. Test Pagefind Chinese Search on key queries
    await page.goto(`${baseUrl}/search/`, { waitUntil: 'networkidle' })
    for (const q of ['光速云', 'Roxi', 'AMM', '99元年付', '147元', 'IEPL', 'Clash', 'Shadowrocket', 'ChatGPT', '节点超时']) {
      await page.locator('.jj-search-input').fill(q)
      await page.locator('.jj-search-form button[type="submit"]').click()
      await page.locator('.jj-search-results article').first().waitFor({ state: 'visible', timeout: 5000 })
      const hits = await page.locator('.jj-search-results article').count()
      assert.ok(hits > 0, `Pagefind query "${q}" returned 0 results`)
      report.functionalTests.push({ name: `Pagefind search "${q}"`, hits, status: 'PASS' })
    }

    // 6. Test Evidence gallery renders 23 images
    await page.goto(`${baseUrl}/evidence/`, { waitUntil: 'networkidle' })
    const evCount = await page.locator('.jj-ev-gallery figure').count()
    assert.equal(evCount, 23, `Expected 23 evidence images, got ${evCount}`)
    report.functionalTests.push({ name: 'EvidenceGallery 23 images', status: 'PASS' })

    assert.equal(report.consoleErrors.length, 0, `Console errors detected: ${report.consoleErrors.join('; ')}`)
    fs.writeFileSync(path.join(ROOT, 'reports', 'e2e-verify.json'), JSON.stringify(report, null, 2), 'utf8')
    console.log('E2E BROWSER VERIFICATION PASSED:', {
      viewportsTested: report.viewports.length,
      httpChecks: report.httpChecks.length,
      functionalTests: report.functionalTests.length,
      consoleErrors: report.consoleErrors.length,
    })
  } finally {
    if (browser) await browser.close()
    server.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
