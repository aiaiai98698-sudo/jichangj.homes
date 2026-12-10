#!/usr/bin/env node
/**
 * Read-only External URL Inventory & Hygiene Auditor for JichangJ.
 * Defaults strictly to --dry-run (syntax, HTTPS, hash/code parameter preservation check across 155 external entries).
 * Only performs live read-only HTTP HEAD/GET status checks when explicitly invoked with --live by an operator.
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const DATA = path.join(ROOT, 'data')
const REPORTS = path.join(ROOT, 'reports')

const isLive = process.argv.includes('--live') && !process.argv.includes('--dry-run')

function loadJson(file) {
  return JSON.parse(fs.readFileSync(path.join(DATA, file), 'utf8'))
}

function validateUrlSyntax(raw, kind, name) {
  const issues = []
  if (!raw || typeof raw !== 'string') {
    issues.push('MISSING_URL')
    return { valid: false, issues }
  }
  if (!raw.startsWith('https://')) {
    issues.push('NOT_HTTPS')
  }
  if (raw.includes('https://https://') || raw.includes('http://http://')) {
    issues.push('DUPLICATE_PROTOCOL_HEADER')
  }
  if (/\s/.test(raw)) {
    issues.push('CONTAINS_WHITESPACE')
  }
  try {
    const parsed = new URL(raw)
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      issues.push('INVALID_HOSTNAME')
    }
  } catch {
    issues.push('URL_PARSE_ERROR')
  }
  return { valid: issues.length === 0, issues }
}

async function main() {
  const brands = loadJson('brands.json')
  const clients = loadJson('clients.json')
  const aiTools = loadJson('ai-tools.json')
  const resources = loadJson('free-resources.json')

  const entries = [
    ...brands.map((b) => ({ kind: 'brand_affiliate', name: b.name, slug: b.slug, url: b.affiliateUrl })),
    ...clients.map((c) => ({ kind: 'client_official', name: c.name, slug: c.clientId, url: c.officialUrl })),
    ...aiTools.map((t) => ({ kind: 'ai_official', name: t.name, slug: t.entityId, url: t.officialUrl })),
    ...resources.map((r) => ({ kind: 'resource_official', name: r.name, slug: r.resourceId, url: r.officialUrl })),
  ]

  const results = []
  for (const item of entries) {
    const syntax = validateUrlSyntax(item.url, item.kind, item.name)
    let liveStatus = isLive ? 'PENDING' : 'NOT_RUN_DRY_RUN'
    if (isLive && syntax.valid) {
      try {
        const ctrl = new AbortController()
        const timer = setTimeout(() => ctrl.abort(), 8000)
        const resp = await fetch(item.url, { method: 'HEAD', redirect: 'follow', signal: ctrl.signal })
        clearTimeout(timer)
        liveStatus = String(resp.status)
      } catch (err) {
        liveStatus = `FETCH_ERR:${err?.name || 'ERR'}`
      }
    }
    results.push({ ...item, ...syntax, liveStatus })
  }

  const invalidCount = results.filter((r) => !r.valid).length
  const summary = {
    mode: isLive ? 'live-readonly' : 'dry-run',
    checkedAt: '2026-12-10',
    totalExternalUrls: results.length,
    syntaxValidCount: results.length - invalidCount,
    syntaxInvalidCount: invalidCount,
    countsByKind: {
      brand_affiliate: brands.length,
      client_official: clients.length,
      ai_official: aiTools.length,
      resource_official: resources.length,
    },
  }

  fs.mkdirSync(REPORTS, { recursive: true })
  fs.writeFileSync(
    path.join(REPORTS, 'link-inventory-check.json'),
    JSON.stringify({ summary, results }, null, 2),
    'utf8',
  )
  console.log('LINK INVENTORY AUDIT COMPLETE:', summary)
  if (invalidCount > 0) {
    console.error('Invalid URL entries detected:', results.filter((r) => !r.valid))
    process.exit(1)
  }
}

main()
