#!/usr/bin/env node
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))

const brands = readJson('data/brands.json')
const plans = readJson('data/plans.json')
const coupons = readJson('data/coupons.json')
const evidence = readJson('data/evidence.json')
const clients = readJson('data/clients.json')
const aiTools = readJson('data/ai-tools.json')
const resources = readJson('data/free-resources.json')
const summary = readJson('data/audit-summary.json')

assert.equal(brands.length, 34, 'Must have exactly 34 brands')
assert.equal(brands.filter((b) => b.isRecommended).length, 15, 'Must have 15 recommended brands')
assert.equal(brands.filter((b) => !b.isRecommended).length, 19, 'Must have 19 other brands')
assert.equal(brands[0].slug, 'guangsuyun', 'Rank 1 must be 光速云')
assert.equal(brands[0].affiliateUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y', 'Guangsuyun URL must match verbatim')
assert.equal(brands[0].plans.length, 7, 'Guangsuyun must have 7 plans')

const roxi = brands.find((b) => b.slug === 'roxi')
assert.ok(roxi, 'Roxi must exist')
assert.equal(roxi.affiliateUrl, 'https://www.roxi123.us/leon', 'Roxi URL must match verbatim')

assert.equal(plans.length, 231, 'Must have 231 parsed plan records')
assert.equal(clients.length, 28, 'Must have 28 clients')
assert.equal(aiTools.length, 45, 'Must have 45 AI tools')
assert.equal(resources.length, 48, 'Must have 48 free resources')
assert.equal(evidence.length, 23, 'Must have 23 evidence images')
assert.equal(summary.keywordCounts.total, 2268, 'Must retain 2268 candidate keywords')
assert.equal(summary.qaCounts.total, 567, 'Must retain 567 Q&As')

// Verify every evidence file exists on disk inside docs/public/evidence
for (const ev of evidence) {
  const filePath = path.join(ROOT, 'docs', 'public', ev.publicPath.replace(/^\//, ''))
  assert.ok(fs.existsSync(filePath), `Missing evidence file: ${filePath}`)
}

// Verify no machine-local absolute home paths leaked into data/
const localPathPrefix = '/' + 'Users/'
for (const rel of fs.readdirSync(path.join(ROOT, 'data'))) {
  const content = fs.readFileSync(path.join(ROOT, 'data', rel), 'utf8')
  assert.ok(!content.includes(localPathPrefix), `Machine-local path found in data/${rel}`)
}

console.log('DATA VERIFICATION PASSED:', {
  brands: brands.length,
  plans: plans.length,
  coupons: coupons.length,
  evidence: evidence.length,
  clients: clients.length,
  aiTools: aiTools.length,
  resources: resources.length,
})
